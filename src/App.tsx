import { useSimStore } from "./features/sim/simStore";
import NetworkView from "./components/NetworkView";

export default function App() {
  const { week, breeding, cats, log, nextWeek, reset } = useSimStore();

  return (
    <div style={{ padding: 20 }}>
      <h1>neko_sim</h1>

      <div>
        <strong>Week {week}</strong> / {breeding ? "繁殖期" : "非繁殖期"}
      </div>

      <button onClick={nextWeek}>1週間進める</button>
      <button onClick={reset}>リセット</button>

      <NetworkView cats={cats} />

      <h2>猫一覧</h2>
      <ul>
        {cats.map((c) => (
          <li key={c.id}>
            #{c.id} {c.sex} {c.ageWeeks}週 {c.phase ?? ""}
          </li>
        ))}
      </ul>

      <h2>ログ</h2>
      <pre>{log.join("\n")}</pre>
    </div>
  );
}