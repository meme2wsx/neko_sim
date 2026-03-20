import type { CatNode } from "../types/cat";

type Props = {
  cats: CatNode[];
};

type Point = {
  x: number;
  y: number;
};

const MAX_DISPLAY = 40;

function getNodeColor(cat: CatNode): string {
  if (cat.sex === "male") {
    return "#60a5fa";
  }

  switch (cat.phase) {
    case "estrus":
      return "#fb7185";
    case "pregnant":
      return "#ef4444";
    case "lactating":
      return "#f59e0b";
    case "weaning":
      return "#facc15";
    default:
      return "#f9a8d4";
  }
}

function getNodeLabel(cat: CatNode): string {
  if (cat.sex === "male") {
    return `M${cat.id}`;
  }
  return `F${cat.id}`;
}

function layoutVertical(nodes: CatNode[], x: number, height: number): Map<number, Point> {
  const map = new Map<number, Point>();

  if (nodes.length === 0) return map;

  const topPadding = 44;
  const bottomPadding = 20;
  const usableHeight = height - topPadding - bottomPadding;
  const gap = usableHeight / (nodes.length + 1);

  nodes.forEach((node, index) => {
    map.set(node.id, {
      x,
      y: topPadding + gap * (index + 1),
    });
  });

  return map;
}

export default function NetworkView({ cats }: Props) {
  const width = 700;
  const height = 420;

  const allMales = cats.filter((c) => c.alive && c.sex === "male");
  const allFemales = cats.filter((c) => c.alive && c.sex === "female");

  const males = allMales.slice(0, MAX_DISPLAY);
  const females = allFemales.slice(0, MAX_DISPLAY);

  const hiddenMaleCount = Math.max(0, allMales.length - males.length);
  const hiddenFemaleCount = Math.max(0, allFemales.length - females.length);

  const malePositions = layoutVertical(males, 180, height);
  const femalePositions = layoutVertical(females, 520, height);

  const estrusFemales = females.filter((c) => c.phase === "estrus");
  const matureMales = males.filter((c) => c.mature);

  const previewEdges =
    estrusFemales.length > 0 && matureMales.length > 0
      ? estrusFemales.map((female, index) => {
        const male = matureMales[index % matureMales.length];
        return { from: male.id, to: female.id };
      })
      : [];

  const immatureCount = cats.filter((c) => !c.mature).length;
  const lactatingCount = cats.filter((c) => c.sex === "female" && c.phase === "lactating").length;
  const weaningCount = cats.filter((c) => c.sex === "female" && c.phase === "weaning").length;

  return (
    <div className="panel">
      <h2>ネットワーク表示</h2>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="network-svg"
        role="img"
        aria-label="猫ネットワーク"
      >
        <text x={140} y={28} className="network-title">
          オス
        </text>
        <text x={500} y={28} className="network-title">
          メス
        </text>

        {previewEdges.map((edge, i) => {
          const from = malePositions.get(edge.from);
          const to = femalePositions.get(edge.to);
          if (!from || !to) return null;

          return (
            <line
              key={`${edge.from}-${edge.to}-${i}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              className="network-edge"
            />
          );
        })}

        {males.map((cat) => {
          const p = malePositions.get(cat.id);
          if (!p) return null;

          return (
            <g key={cat.id}>
              <circle
                cx={p.x}
                cy={p.y}
                r={16}
                fill={getNodeColor(cat)}
                stroke={cat.mature ? "#1e3a8a" : "#94a3b8"}
                strokeWidth={3}
              />
              <text x={p.x} y={p.y + 4} textAnchor="middle" className="node-label">
                {getNodeLabel(cat)}
              </text>
            </g>
          );
        })}

        {females.map((cat) => {
          const p = femalePositions.get(cat.id);
          if (!p) return null;

          return (
            <g key={cat.id}>
              <circle
                cx={p.x}
                cy={p.y}
                r={16}
                fill={getNodeColor(cat)}
                stroke={cat.mature ? "#881337" : "#94a3b8"}
                strokeWidth={3}
              />
              <text x={p.x} y={p.y + 4} textAnchor="middle" className="node-label">
                {getNodeLabel(cat)}
              </text>
            </g>
          );
        })}

        {hiddenMaleCount > 0 && (
          <g>
            <rect x={110} y={height - 36} width={140} height={24} rx={12} fill="#e2e8f0" />
            <text x={180} y={height - 20} textAnchor="middle" className="network-summary-label">
              +{hiddenMaleCount} 匹 非表示
            </text>
          </g>
        )}

        {hiddenFemaleCount > 0 && (
          <g>
            <rect x={450} y={height - 36} width={140} height={24} rx={12} fill="#fce7f3" />
            <text x={520} y={height - 20} textAnchor="middle" className="network-summary-label">
              +{hiddenFemaleCount} 匹 非表示
            </text>
          </g>
        )}
      </svg>

      <div className="network-legend">
        <div className="legend-group">

          <div className="legend-title">背景色（状態）</div>

          <span><i className="legend-dot male" /> オス</span>
          <span><i className="legend-dot estrus" /> 発情メス</span>
          <span><i className="legend-dot pregnant" /> 妊娠中メス</span>
          <span><i className="legend-dot lactating" /> 授乳中メス</span>
          <span><i className="legend-dot weaning" /> 離乳中メス</span>
          <span><i className="legend-dot female" /> 非発情メス</span>
        </div>

        <div className="legend-group">
          <div className="legend-title">枠線（成熟状態）</div>

          <span><i className="legend-ring mature" /> 成熟個体</span>
          <span><i className="legend-ring immature" /> 未成熟個体（こねこ含む）</span>
        </div>
      </div>

      <div className="network-meta">
        表示中: オス {males.length}/{allMales.length} ・ メス {females.length}/{allFemales.length}
        {" / "}
        未成熟個体 {immatureCount}
        {" / "}
        授乳中 {lactatingCount}
        {" / "}
        離乳中 {weaningCount}
      </div>
    </div>
  );
}