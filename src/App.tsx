import { useSimStore } from "./features/sim/simStore";
import NetworkView from "./components/NetworkView";
import StatsChart from "./components/StatsChart";

export default function App() {
  const { week, breeding, cats, log, history, params, nextWeek, reset } = useSimStore();

  return (
    <div className="app-shell">
      <h1>猫シミュレーション</h1>

      <div className="params-block">
        <div>パラメータ:</div>
        <ol>
          <li>同腹子数 (litter size) {params.litterMin}-{params.litterMax}</li>
          <li>環境収容力 (K) {params.carryingCapacity}</li>
          <li>幼若死亡率係数 {params.kittenMortalityBoost.toFixed(1)}</li>
          <li>繁殖期間長 {params.breedingWeeks}週</li>
        </ol>
      </div>

      <div className="top-bar">
        <strong>
          Week {week} / {breeding ? "繁殖期" : "非繁殖期"}
        </strong>
      </div>

      <div className="button-row">
        <button onClick={nextWeek}>1週間進める</button>
        <button onClick={reset}>リセット</button>
      </div>

      <div className="top-grid">
        <div className="top-grid-left">
          <NetworkView cats={cats} />
        </div>

        <div className="top-grid-right">
          <StatsChart data={history} />
        </div>
      </div>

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