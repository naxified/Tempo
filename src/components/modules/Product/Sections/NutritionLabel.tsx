import type { CSSProperties } from "react";
import { dailyValue } from "@/lib/pricing";
import type { Flavor } from "@/types/flavor.types";

/** A US-style nutrition label beside a short "what's in it" pitch. */
export function NutritionLabel({ flavor: f }: { flavor: Flavor }) {
  const n = f.nut;
  const rows = [
    { name: "Total Fat", v: n.fat, dv: dailyValue(n.fat, 78) },
    { name: "Sodium", v: n.sodium, dv: dailyValue(n.sodium, 2300) },
    { name: "Total Carbohydrate", v: n.carb, dv: dailyValue(n.carb, 275) },
  ];
  return (
    <section className="xu" aria-labelledby="xu-h">
      <div className="wrap xu-grid">
        <div className="xu-copy rv">
          <p className="zk">
            <span className="zk-dot" />
            Nutrition
          </p>
          <h2 id="xu-h" className="zh2">
            Water. Coffee. <em>{f.extra}</em>
          </h2>
          <p className="zhead-p">Short labels are the point. Every can is made from cold-steeped arabica, filtered water and only what the name says.</p>
          <ul className="xu-facts">
            <li>
              <b>18 h</b>
              <span>Cold steep</span>
            </li>
            <li>
              <b>{n.added}</b>
              <span>Added sugar</span>
            </li>
            <li>
              <b>9 mo</b>
              <span>Shelf life, no preservatives</span>
            </li>
          </ul>
        </div>
        <div className="xu-label rv" style={{ "--d": ".1s" } as CSSProperties} aria-label="Nutrition facts, sample">
          <h3>Nutrition Facts</h3>
          <p className="xu-serv">
            <span>1 serving per container</span>
            <b>
              Serving size <span>1 can (355 mL)</span>
            </b>
          </p>
          <div className="xu-cal">
            <span>
              <small>Amount per serving</small>
              <b>Calories</b>
            </span>
            <b>{n.cal}</b>
          </div>
          <p className="xu-dv">% Daily Value*</p>
          <dl>
            {rows.map((r) => (
              <div key={r.name}>
                <dt>
                  <b>{r.name}</b> {r.v}
                </dt>
                <dd>{r.dv}</dd>
              </div>
            ))}
            <div className="in">
              <dt>Total Sugars {n.sugar}</dt>
              <dd />
            </div>
            <div className="in2">
              <dt>Includes {n.added} Added Sugars</dt>
              <dd>{dailyValue(n.added, 50)}</dd>
            </div>
            <div className="thick">
              <dt>
                <b>Protein</b> {n.protein}
              </dt>
              <dd />
            </div>
            <div>
              <dt>
                <b>Caffeine</b> {f.mg} mg
              </dt>
              <dd />
            </div>
          </dl>
          <p className="xu-foot">* Sample label for a design concept, not real nutrition data.</p>
        </div>
      </div>
    </section>
  );
}
