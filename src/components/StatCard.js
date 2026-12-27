import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatCard({ item }) {
  const negative = item.change?.startsWith("-");

  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{item.title}</span>

        <div className={`stat-icon ${item.color}`}>
          <TrendingUp size={19} />
        </div>
      </div>

      <h2>{item.value}</h2>

      <div className="stat-bottom">
        <span className={negative ? "negative" : "positive"}>
          {negative ? (
            <TrendingDown size={14} />
          ) : (
            <TrendingUp size={14} />
          )}
          {item.change}
        </span>

        <small>{item.description}</small>
      </div>
    </div>
  );
}