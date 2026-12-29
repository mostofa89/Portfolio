import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { predict } from "../src/data/freight.js";
const { routes } = JSON.parse(readFileSync("public/freight-models.json"));
const checks = JSON.parse(readFileSync(process.argv[2]));
for (const [i, [weight, market_index, quote_signal], [a, b]] of checks) {
  const { mae, rmse, rate } = predict(routes[i], {
    weight,
    market_index,
    quote_signal,
  });
  assert(
    Math.abs(mae - a) < 1e-6 &&
      Math.abs(rmse - b) < 1e-6 &&
      Math.abs(rate - (a + b) * 0.505) < 1e-6,
  );
}
console.log(checks.length, "cases matched both CatBoost models");
