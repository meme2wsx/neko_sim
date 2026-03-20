import { useSimStore } from "./features/sim/simStore";
import NetworkView from "./components/NetworkView";
import StatsChart from "./components/StatsChart";
import ControlPanel from "./components/ControlPanel";

const MAX_DISPLAY = 40;

export default function App() {
  const { week, breeding, cats, totalDeaths, log, history, nextWeek, reset } = useSimStore();
  const aliveCats = cats.filter((cat) => cat.alive);
  const maleCount = aliveCats.filter((cat) => cat.sex === "male").length;
  const femaleCount = aliveCats.filter((cat) => cat.sex === "female").length;
  const matureCount = aliveCats.filter((cat) => cat.mature).length;
  const activePhaseCount = aliveCats.filter(
    (cat) => cat.sex === "female" && cat.phase && cat.phase !== "anestrus"
  ).length;
  const allMalesNet = cats.filter((c) => c.alive && c.sex === "male");
  const allFemalesNet = cats.filter((c) => c.alive && c.sex === "female");
  const malesNet = allMalesNet.slice(0, MAX_DISPLAY);
  const femalesNet = allFemalesNet.slice(0, MAX_DISPLAY);
  const immatureCount = cats.filter((c) => !c.mature).length;
  const lactatingCount = cats.filter((c) => c.sex === "female" && c.phase === "lactating").length;
  const weaningCount = cats.filter((c) => c.sex === "female" && c.phase === "weaning").length;

  return (
    <div className="app-shell">
      <header className="page-header">
        <div className="page-heading-content">
          <div className="page-eyebrow">neko_sim / dashboard</div>
          <div className="page-title-row">
            <h1 className="page-title">猫シミュレーション</h1>
            <div className="top-bar">
              <span className="status-badge">Week {week}</span>
              <span className={`status-badge ${breeding ? "status-badge--open" : "status-badge--muted"}`}>
                {breeding ? "繁殖期" : "非繁殖期"}
              </span>
            </div>
          </div>
          <p className="page-subtitle">
            繁殖サイクル、個体数推移、成熟状態を週ごとに追跡します。
          </p>
        </div>

        <div className="sidebar-action-row header-sim-actions">
          <button className="button button-primary" onClick={nextWeek}>
            1週間進める
          </button>
          <button className="button" onClick={reset}>
            リセット
          </button>
        </div>

        <div className="page-actions">
          <ControlPanel />
        </div>
      </header>

      <div className="main-grid">
        {/* 左カラム: ネットワーク表示 + legend + ボタン */}
        <div className="main-left">
          <NetworkView cats={cats} />

          <div className="legend-bar">
            <div className="legend-group panel panel--compact">
              <div className="legend-title">背景色（状態）</div>
              <span><i className="legend-dot male" /> オス</span>
              <span><i className="legend-dot estrus" /> 発情メス</span>
              <span><i className="legend-dot pregnant" /> 妊娠中メス</span>
              <span><i className="legend-dot lactating" /> 授乳中メス</span>
              <span><i className="legend-dot weaning" /> 離乳中メス</span>
              <span><i className="legend-dot female" /> 非発情メス</span>
            </div>

            <div className="legend-side-stack">
              <div className="legend-group panel panel--compact">
                <div className="legend-title">枠線（成熟状態）</div>
                <span><i className="legend-ring mature" /> 成熟個体</span>
                <span><i className="legend-ring immature" /> 未成熟個体（こねこ含む）</span>
              </div>

              <div className="panel panel--compact total-deaths-card">
                <div className="legend-title">全期間総死亡数</div>
                <div className="total-deaths-value">{totalDeaths}</div>
              </div>
            </div>
          </div>

          <div className="network-meta">
            表示中: オス {malesNet.length}/{allMalesNet.length} ・ メス {femalesNet.length}/{allFemalesNet.length}
            {" / "}未成熟個体 {immatureCount}
            {" / "}授乳中 {lactatingCount}
            {" / "}離乳中 {weaningCount}
          </div>
        </div>

        {/* 右カラム: グラフ + summary + 猫一覧/ログ */}
        <div className="main-right">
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
          </section>

          <section className="panel log-panel">
            <div className="panel-heading panel-heading--tight">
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
    </div>
  );
}