import { useSimStore } from "./features/sim/simStore";
import NetworkView from "./components/NetworkView";
import StatsChart from "./components/StatsChart";

export default function App() {
  const { week, breeding, cats, log, history, nextWeek, reset } = useSimStore();

  return (
    <div style={{ padding: 20 }}>
      <h1>neko_sim</h1>

      <div style={{ marginBottom: 12 }}>
        <strong>Week {week}</strong> / {breeding ? "繁殖期" : "非繁殖期"}
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button onClick={nextWeek}>1週間進める</button>
        <button onClick={reset}>リセット</button>
      </div>

      <NetworkView cats={cats} />

      <StatsChart data={history} />

      <div className="panel">
        <h2>猫一覧</h2>
        <ul>
          {cats.map((c) => (
            <li key={c.id}>
              #{c.id} {c.sex} / {c.ageWeeks}週 / {c.mature ? "成熟" : "未成熟"}
              {c.sex === "female" ? ` / ${c.phase ?? "anestrus"}` : ""}
            </li>
          ))}
        </ul>
      </div>

      <div className="panel">
        <h2>ログ</h2>
        <pre>{log.join("\n")}</pre>
      </div>
    </div>
  );
}