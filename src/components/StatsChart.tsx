type Props = {
  data: any[];
};

export default function StatsChart({ data }: Props) {
  const width = 700;
  const height = 240;
  const padding = 30;

  if (data.length === 0) return null;

  const maxY = Math.max(...data.map(d => d.total), 10);

  const scaleX = (i: number) =>
    padding + (i / (data.length - 1)) * (width - padding * 2);

  const scaleY = (v: number) =>
    height - padding - (v / maxY) * (height - padding * 2);

  const makePath = (key: string) =>
    data
      .map((d, i) => {
        const x = scaleX(i);
        const y = scaleY(d[key]);
        return `${i === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");

  return (
    <div className="panel">
      <h2>個体数推移</h2>

      <svg viewBox={`0 0 ${width} ${height}`} className="network-svg">
        <path d={makePath("total")} stroke="#111827" fill="none" strokeWidth={2} />
        <path d={makePath("male")} stroke="#60a5fa" fill="none" strokeWidth={2} />
        <path d={makePath("female")} stroke="#f472b6" fill="none" strokeWidth={2} />
        <path d={makePath("kittens")} stroke="#22c55e" fill="none" strokeWidth={2} />
      </svg>

      <div className="network-legend">
        <span>■ 総数</span>
        <span>■ オス</span>
        <span>■ メス</span>
        <span>■ 子猫</span>
      </div>
    </div>
  );
}