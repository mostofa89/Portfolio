import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { predict } from "../data/freight";
import { asset, publicBase } from "./shared";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const fields = {
  weight: ["Cargo weight", (v) => v.toLocaleString("en-US") + " lb", 1],
  market_index: ["Market index", (v) => v.toFixed(5), 0.00001],
  quote_signal: ["Quote signal", (v) => v.toFixed(5), 0.00001],
};

function Calculator({ routes, bounds }) {
  const [index, setIndex] = useState(0);
  const [changes, setChanges] = useState({});
  const route = routes[index];
  const inputs = { ...route, ...changes };
  const { rate, mae, rmse } = predict(route, inputs);
  return (
    <div className="grid lg:grid-cols-2 rounded-3xl overflow-hidden border border-white/10 bg-surface">
      <div className="relative flex flex-col justify-between min-h-80 p-6 sm:p-10 isolate">
        <img
          src={asset("freight")}
          loading="lazy"
          alt=""
          className="absolute inset-0 w-full h-full object-cover -z-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/80 -z-10" />
        <div>
          <div className="label flex items-center gap-3">
            <span className="dot" />
            Live CatBoost demo
          </div>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            Freight rate estimator
          </h3>
        </div>
        <div className="mt-20">
          <p className="text-white text-sm">Estimated load price · USD</p>
          <output
            aria-label="Predicted rate"
            className="block text-mint text-[clamp(2.5rem,5vw,5rem)] tracking-tighter leading-tight font-bold tabular-nums"
          >
            {usd.format(rate)}
          </output>
          <div className="text-sm text-gray-200">
            {usd.format(rate / route.distance)} per mile
          </div>
        </div>
      </div>
      <div className="p-5 sm:p-9 min-w-0">
        <div className="flex items-center justify-between mb-3">
          <label htmlFor="lane" className="text-sm font-semibold">
            Sample route
          </label>
          <button
            className="text-mint text-sm flex items-center gap-2 hover:text-white"
            onClick={() => setChanges({})}
          >
            <RotateCcw size={14} />
            Reset inputs
          </button>
        </div>
        <select
          id="lane"
          className="bg-[#0d1116] rounded-lg border border-white/20 w-full p-3 text-sm"
          value={index}
          onChange={(e) => {
            setIndex(Number(e.target.value));
            setChanges({});
          }}
        >
          {routes.map((r, i) => (
            <option key={i} value={i}>
              {r.pickup} → {r.delivery}
            </option>
          ))}
        </select>
        <p className="mt-2 text-xs">
          {route.distance.toLocaleString("en-US")} miles · {route.equipment} ·{" "}
          {route.date}
        </p>
        {Object.entries(fields).map(([key, [label, format, step]]) => (
          <label key={key} className="block mt-5 text-sm">
            <span className="flex justify-between">
              {label}
              <span className="text-mint tabular-nums">
                {format(inputs[key])}
              </span>
            </span>
            <input
              aria-label={label}
              type="range"
              className="block accent-mint w-full cursor-pointer mt-2"
              value={inputs[key]}
              min={bounds[key][0]}
              max={bounds[key][1]}
              step={step}
              onChange={(e) =>
                setChanges({ ...changes, [key]: e.target.valueAsNumber })
              }
            />
          </label>
        ))}
        <div className="mt-6 border-t border-white/10 pt-5 grid grid-cols-2 gap-4">
          {[
            ["MAE model", mae],
            ["RMSE model", rmse],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-xs">{label}</p>
              <div className="font-semibold tabular-nums mt-1">
                {usd.format(value)}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed">
          I average the two estimates and add 1%. Try changing a load from my
          2025 validation set. These are historical simulations, not current
          quotes.
        </p>
      </div>
    </div>
  );
}

export default function FreightEstimator() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (failed) return;
    const controller = new AbortController();
    fetch(publicBase + "freight-models.json", {
      signal: controller.signal,
    })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then(setData)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [failed]);
  if (failed)
    return (
      <button
        className="btn border border-white/20"
        onClick={() => setFailed(false)}
      >
        Retry loading the freight models
      </button>
    );
  return data ? (
    <Calculator {...data} />
  ) : (
    <p role="status">Loading both CatBoost models…</p>
  );
}
