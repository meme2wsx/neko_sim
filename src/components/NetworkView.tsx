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
  return String(cat.id);
}

function layoutHorizontal(nodes: CatNode[], y: number, width: number): Map<number, Point> {
  const map = new Map<number, Point>();

  if (nodes.length === 0) return map;

  const leftPadding = 30;
  const rightPadding = 30;
  const usableWidth = width - leftPadding - rightPadding;
  const gap = usableWidth / (nodes.length + 1);

  nodes.forEach((node, index) => {
    map.set(node.id, {
      x: leftPadding + gap * (index + 1),
      y,
    });
  });

  return map;
}

export default function NetworkView({ cats }: Props) {
  const width = 560;
  const height = 252;
  const maleY = 84;
  const femaleY = 182;
  const dividerY = 132;
  const maleHiddenY = maleY - 40;
  const femaleHiddenY = Math.min(height - 30, femaleY + 26);

  const allMales = cats.filter((c) => c.alive && c.sex === "male");
  const allFemales = cats.filter((c) => c.alive && c.sex === "female");

  const males = allMales.slice(0, MAX_DISPLAY);
  const females = allFemales.slice(0, MAX_DISPLAY);

  const hiddenMaleCount = Math.max(0, allMales.length - males.length);
  const hiddenFemaleCount = Math.max(0, allFemales.length - females.length);

  const malePositions = layoutHorizontal(males, maleY, width);
  const femalePositions = layoutHorizontal(females, femaleY, width);

  const estrusFemales = females.filter((c) => c.phase === "estrus");
  const matureMales = males.filter((c) => c.mature);

  const previewEdges =
    estrusFemales.length > 0 && matureMales.length > 0
      ? estrusFemales.map((female, index) => {
        const male = matureMales[index % matureMales.length];
        return { from: male.id, to: female.id };
      })
      : [];

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">Relations</p>
          <h2>ネットワーク表示</h2>
        </div>
        <span className="panel-count">{males.length + females.length} visible</span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="network-svg"
        role="img"
        aria-label="猫ネットワーク"
      >
        <rect x={1} y={1} width={width - 2} height={height - 2} rx={16} className="network-frame" />
        <text x={24} y={38} className="network-title">
          オス
        </text>
        <text x={24} y={154} className="network-title">
          メス
        </text>
        <line x1={20} y1={dividerY} x2={width - 20} y2={dividerY} className="network-divider" />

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
                r={12}
                fill={getNodeColor(cat)}
                stroke={cat.mature ? "#1e3a8a" : "#94a3b8"}
                strokeWidth={2.5}
              />
              <text x={p.x} y={p.y + 3} textAnchor="middle" className="node-label">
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
                r={12}
                fill={getNodeColor(cat)}
                stroke={cat.mature ? "#881337" : "#94a3b8"}
                strokeWidth={2.5}
              />
              <text x={p.x} y={p.y + 3} textAnchor="middle" className="node-label">
                {getNodeLabel(cat)}
              </text>
            </g>
          );
        })}

        {hiddenMaleCount > 0 && (
          <g>
            <rect x={width - 164} y={maleHiddenY} width={140} height={24} rx={12} fill="#ddf4ff" />
            <text x={width - 94} y={maleHiddenY + 16} textAnchor="middle" className="network-summary-label">
              +{hiddenMaleCount} 匹 非表示
            </text>
          </g>
        )}

        {hiddenFemaleCount > 0 && (
          <g>
            <rect x={width - 164} y={femaleHiddenY} width={140} height={24} rx={12} fill="#ffeff7" />
            <text x={width - 94} y={femaleHiddenY + 16} textAnchor="middle" className="network-summary-label">
              +{hiddenFemaleCount} 匹 非表示
            </text>
          </g>
        )}
      </svg>
    </section>
  );
}