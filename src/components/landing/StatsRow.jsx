import { useInView, useCounter } from "../../hooks/useInView.js";
import { statItems } from "../../content/siteData.js";

function CounterItem({ number, label, start }) {
  const value = useCounter(number, start);
  return (
    <div className="stat-item">
      <h3>{value}K +</h3>
      <p>{label}</p>
    </div>
  );
}

// Banner biru: angka naik saat masuk layar
export default function StatsRow() {
  const [ref, visible] = useInView(0.3);
  return (
    <section className="stats" ref={ref}>
      <div className="container">
        <div className="stat-row">
          {statItems.map((c) => (
            <CounterItem key={c.label} number={c.number} label={c.label} start={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
