"use client";

import { useState } from "react";

const scenarios = [
  { label: "Early dip", prices: [100, 72, 63, 85, 108, 125] },
  { label: "Steady climb", prices: [75, 85, 95, 105, 115, 125] },
  { label: "Late downturn", prices: [100, 109, 119, 126, 106, 82] },
];

const contribution = 100;
const money = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" });

export default function DcaExample() {
  const [selected, setSelected] = useState(0);
  const { prices } = scenarios[selected];
  const total = prices.length * contribution;
  const finalPrice = prices[prices.length - 1];
  const recurring = prices.reduce((units, price) => units + contribution / price, 0) * finalPrice;
  const lumpSum = (total / prices[0]) * finalPrice;

  return (
    <section className="dca-example" aria-labelledby="example-title">
      <h2 id="example-title">Try a price scenario</h2>
      <p>Compare six monthly purchases of A$100 with one A$600 purchase in month one. The example uses synthetic prices and excludes fees.</p>
      <fieldset>
        <legend>Price path</legend>
        {scenarios.map(({ label }, index) => (
          <label key={label}>
            <input type="radio" name="price-path" checked={selected === index} onChange={() => setSelected(index)} />
            {label}
          </label>
        ))}
      </fieldset>
      <div aria-live="polite" aria-atomic="true">
        <dl>
          <div><dt>Monthly purchases</dt><dd>{money.format(recurring)}</dd></div>
          <div><dt>Lump sum</dt><dd>{money.format(lumpSum)}</dd></div>
        </dl>
        <p className="sample-prices">Monthly prices {prices.map((price) => `A$${price}`).join(" · ")}</p>
      </div>
    </section>
  );
}
