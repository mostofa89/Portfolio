// The exporter folds route, date and equipment splits into the trees.
// Match CatBoost's float32 feature comparisons and float64 leaf sums.
export function predict(route, { weight, market_index, quote_signal }) {
  const d = route.distance;
  const log = Math.log1p(quote_signal);
  const features = [
    weight,
    market_index,
    quote_signal,
    log,
    log * d,
    weight * d,
    market_index * d,
  ].map(Math.fround);
  const [mae, rmse] = route.models.map(({ trees, scale, bias }) => {
    let sum = 0;
    for (const [tests, leaves] of trees) {
      let index = 0;
      for (let i = 0; i < tests.length; i++) {
        const [feature, border] = tests[i];
        if (features[feature] > Math.fround(border)) index |= 1 << i;
      }
      sum += leaves[index];
    }
    return sum * scale + bias;
  });
  return { mae, rmse, rate: (mae + rmse) * 0.5 * 1.01 };
}
