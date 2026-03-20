import type { StatsPoint } from "../types/sim";

type Props = {
  data: StatsPoint[];
};

export default function StatsChart({ data }: Props) {
  const width = 700;
  const height = 240;
  const padding = 30;

  if (data.length === 0) {
    return (
      <section className="panel trend-panel">
        <div className="panel-heading">
          <div>
            <p className="panel-kicker">Trend</p>
            <h2>個体数推移</h2>
          </div>
        </div>

        <div className="empty-state">
          <strong>まだ履歴がありません</strong>
          <p>1週間進めると、個体数推移のラインチャートが表示されます。</p>
        </div>
      </section>
    );
  }

  const maxY = Math.max(...data.map((point) => point.total), 10);
  const tickCount = 4;
  const gridValues = Array.from({ length: tickCount + 1 }, (_, index) =>
    Math.round((maxY / tickCount) * index)
  );

  const scaleX = (index: number) =>
    data.length === 1 ? width / 2 : padding + (index / (data.length - 1)) * (width - padding * 2);

  const scaleY = (value: number) =>
    height - padding - (value / maxY) * (height - padding * 2);

  const buildLine = (key: keyof StatsPoint) =>
    data
      .map((point, index) => {
        const x = scaleX(index);
        const y = scaleY(point[key] as number);
        return `${index === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");

  const latest = data[data.length - 1];

  return (
    <section className="panel trend-panel">
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">Trend</p>
          <h2>個体数推移</h2>
        </div>
        <span className="panel-count">latest {latest.total}</span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg" role="img" aria-label="個体数推移グラフ">
        {gridValues.map((value) => {
          const y = scaleY(value);
          return (
            <g key={value}>
              <line x1={padding} y1={y} x2={width - padding} y2={y} className="chart-grid-line" />
              <text x={10} y={y + 4} className="chart-axis-label">
                {value}
              </text>
            </g>
          );
        })}

        <path d={buildLine("total")} stroke="#0969da" fill="none" strokeWidth={2.5} />
        <path d={buildLine("male")} stroke="#1f6feb" fill="none" strokeWidth={2} />
        <path d={buildLine("female")} stroke="#bf3989" fill="none" strokeWidth={2} />
        <path d={buildLine("kittens")} stroke="#1a7f37" fill="none" strokeWidth={2} />

        {data.map((point, index) => (
          <circle
            key={`${point.week}-${index}`}
            cx={scaleX(index)}
            cy={scaleY(point.total)}
            r={3.5}
            fill="#ffffff"
            stroke="#0969da"
            strokeWidth={2}
          />
        ))}
      </svg>

      <div className="chart-legend">
        <span><i className="legend-swatch legend-swatch--total" /> 総数</span>
        <span><i className="legend-swatch legend-swatch--male" /> オス</span>
        <span><i className="legend-swatch legend-swatch--female" /> メス</span>
        <span><i className="legend-swatch legend-swatch--kittens" /> 子猫</span>
      </div>

      <div className="chart-footer">
        <span>最終更新週: {latest.week}</span>
        <span>子猫: {latest.kittens}</span>
      </div>
    </section>
  );
}