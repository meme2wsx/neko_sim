import { useSimStore } from "./features/sim/simStore";
import NetworkView from "./components/NetworkView";
import StatsChart from "./components/StatsChart";
import ControlPanel from "./components/ControlPanel";

export default function App() {
  const { week, breeding, cats, log, history, params, nextWeek, reset } = useSimStore();
  const aliveCats = cats.filter((cat) => cat.alive);
  const maleCount = aliveCats.filter((cat) => cat.sex === "male").length;
  const femaleCount = aliveCats.filter((cat) => cat.sex === "female").length;
  const matureCount = aliveCats.filter((cat) => cat.mature).length;
  const activePhaseCount = aliveCats.filter(
    (cat) => cat.sex === "female" && cat.phase && cat.phase !== "anestrus"
  ).length;

  return (
    <div className="app-shell">
      <header className="page-header">
        <div>
          <div className="page-eyebrow">neko_sim / dashboard</div>
          <h1 className="page-title">猫シミュレーション</h1>
          <p className="page-subtitle">
            繁殖サイクル、個体数推移、成熟状態を週ごとに追跡します。
          </p>
        </div>

        <div className="page-actions">
          <div className="top-bar">
            <span className="status-badge">Week {week}</span>
            <span className={`status-badge ${breeding ? "status-badge--open" : "status-badge--muted"}`}>
              {breeding ? "繁殖期" : "非繁殖期"}
            </span>
          </div>
        </div>
      </header>

      <div className="workspace-grid">
        <div className="workspace-main">
          <NetworkView cats={cats} />
          <StatsChart data={history} />

          <section className="summary-grid summary-grid--compact" aria-label="シミュレーション概要">
            <article className="summary-card summary-card--compact">
              <span className="summary-label">生存個体</span>
              <strong className="summary-value">{aliveCats.length}</strong>
              <span className="summary-meta">オス {maleCount} / メス {femaleCount}</span>
            </article>
            <article className="summary-card summary-card--compact">
              <span className="summary-label">成熟個体</span>
              <strong className="summary-value">{matureCount}</strong>
              <span className="summary-meta">成体比率 {aliveCats.length === 0 ? 0 : Math.round((matureCount / aliveCats.length) * 100)}%</span>
            </article>
            <article className="summary-card summary-card--compact">
              <span className="summary-label">活動中メス</span>
              <strong className="summary-value">{activePhaseCount}</strong>
              <span className="summary-meta">発情・妊娠・授乳・離乳を集計</span>
            </article>
            <article className="summary-card summary-card--compact">
              <span className="summary-label">環境設定</span>
              <strong className="summary-value">K {params.carryingCapacity}</strong>
              <span className="summary-meta">繁殖期間 {params.breedingWeeks}週</span>
            </article>
          </section>
        </div>

        <aside className="workspace-side">
          <ControlPanel />

          <section className="panel panel--compact">
            <div className="panel-heading">
              <div>
                <p className="panel-kicker">Simulation</p>
                <h2>シミュレーション操作</h2>
              </div>
            </div>

            <div className="sidebar-action-row">
              <button className="button button-primary" onClick={nextWeek}>
                1週間進める
              </button>
              <button className="button" onClick={reset}>
                リセット
              </button>
            </div>
          </section>
        </aside>
      </div>

      <div className="bottom-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <p className="panel-kicker">Population</p>
              <h2>猫一覧</h2>
            </div>
            <span className="panel-count">{aliveCats.length} cats</span>
          </div>

          <ul className="cat-list">
          {cats.map((c) => (
            <li key={c.id} className="cat-row">
              <div className="cat-row-primary">
                <span className="cat-id">#{c.id}</span>
                <span className={`cat-sex ${c.sex === "male" ? "cat-sex--male" : "cat-sex--female"}`}>
                  {c.sex === "male" ? "オス" : "メス"}
                </span>
              </div>
              <div className="cat-row-meta">
                <span>{c.ageWeeks}週齢</span>
                <span>{c.mature ? "成熟" : "未成熟"}</span>
                <span>{c.alive ? "生存" : "死亡"}</span>
                {c.sex === "female" ? <span>{c.phase ?? "anestrus"}</span> : null}
              </div>
            </li>
          ))}
          </ul>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <p className="panel-kicker">Activity</p>
              <h2>ログ</h2>
            </div>
            <span className="panel-count">{log.length} entries</span>
          </div>

          <pre className="log-output">{log.join("\n")}</pre>
        </section>
      </div>
    </div>
  );
}