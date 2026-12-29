"""Run from the portfolio root with a checkout of mostofa89/freight-rate-prediction as argv[1]."""
from pathlib import Path
from itertools import product
import json
import sys
import tempfile
import numpy as np
import pandas as pd
from catboost import CatBoostRegressor

root = Path(sys.argv[1]).resolve()
sys.path.insert(0, str(root))
from features_engineering import clean_datasets, xy

samples = pd.read_csv(root / "data/validation.csv").iloc[[1, 7, 34, 48, 83, 94]]
reference = pd.read_csv(root / "validation_predictions.csv").set_index("load_id")
bounds = {"weight": [10000, 44000], "market_index": [0.8, 1.2], "quote_signal": [1.75, 2.5]}
variables = ["weight_filled", "market_index_filled", "quote_signal", "quote_signal_log",
             "rpm_hint", "weight_x_distance", "mi_x_distance"]
rng = np.random.default_rng(89)
models = []
for loss in ("mae", "rmse"):
    model = CatBoostRegressor().load_model(str(root / f"artifacts/cat_{loss}.cbm"))
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / "model.json"
        model.save_model(str(path), format="json")
        models.append((model, json.loads(path.read_text())))


def specialize(model, data, features):
    """Fold constant decisions into each tree, retaining every reachable leaf."""
    names = model.feature_names_
    # CatBoost category statistics can include numeric splits. All varying
    # features here are monotone, so checking the corners proves constancy.
    for ctr in data["features_info"].get("ctrs", []):
        for e in ctr["elements"]:
            if "float_feature_index" in e:
                values = features[names[e["float_feature_index"]]].astype("float32")
                assert (values > np.float32(e["border"])).nunique() == 1
    masks = model.calc_leaf_indexes(features.iloc[:1])[0]
    scale, (bias,) = data["scale_and_bias"]
    trees = []
    for mask, tree in zip(masks, data["oblivious_trees"], strict=True):
        fixed = int(mask)
        bits, tests = [], []
        for level, split in enumerate(tree["splits"]):
            if split["split_type"] != "FloatFeature":
                continue
            name = names[split["float_feature_index"]]
            if name not in variables:
                continue
            bit = 1 << level
            fixed &= ~bit
            bits.append(bit)
            tests.append([variables.index(name), split["border"]])
        leaves = []
        for i in range(1 << len(bits)):
            index = fixed + sum(bit for j, bit in enumerate(bits) if i & (1 << j))
            leaves.append(tree["leaf_values"][index])
        trees.append([tests, leaves])
    return dict(scale=scale, bias=bias, trees=trees)


routes, checks = [], []
for route, (_, sample) in enumerate(samples.iterrows()):
    rows = pd.DataFrame([sample] * 109).reset_index(drop=True)
    rows.loc[1:8, list(bounds)] = list(product(*bounds.values()))
    for name, (lo, hi) in bounds.items():
        rows.loc[9:, name] = rng.uniform(lo, hi, 100)
    assert not rows[list(bounds)].isna().any().any()
    features = xy(clean_datasets(rows, fit=False, medians={"weight":0, "market_index":0})[0])
    results = np.array([model.predict(features) for model, _ in models]).T
    assert abs(results[0].mean()*1.01 - reference.loc[sample.load_id, "predicted_rate"]) < 1e-6
    for inputs, outputs in zip(rows[list(bounds)].values, results):
        checks.append([route, inputs.tolist(), outputs.tolist()])
    routes.append(dict(sample[["pickup","delivery","distance","equipment","date",*bounds]],
                       models=[specialize(m, d, features) for m,d in models]))

Path("public/freight-models.json").write_text(json.dumps(dict(bounds=bounds, routes=routes), separators=(",",":")))
if len(sys.argv)>2:
    Path(sys.argv[2]).write_text(json.dumps(checks))
