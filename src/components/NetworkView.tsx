import type { CatNode } from "../types/cat";

type Props = {
  cats: CatNode[];
};

type Point = {
  x: number;
  y: number;
};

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

  const gap = height / (nodes.length + 1);

  nodes.forEach((node, index) => {
    map.set(node.id, {
      x,
      y: gap * (index + 1),
    });
  });

  return map;
}

export default function NetworkView({ cats }: Props) {
  const width = 700;
  const height = 420;

  const males = cats.filter((c) => c.alive && c.sex === "male");
  const females = cats.filter((c) => c.alive && c.sex === "female");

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
                r={20}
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
                r={20}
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
      </svg>

      <div className="network-legend">
        <span><i className="legend-dot male" /> オス</span>
        <span><i className="legend-dot estrus" /> 発情中メス</span>
        <span><i className="legend-dot pregnant" /> 妊娠中メス</span>
        <span><i className="legend-dot female" /> 通常メス</span>
      </div>
    </div>
  );
}