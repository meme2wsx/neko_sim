import { useSimStore } from "../features/sim/simStore";

export default function ControlPanel() {
  const { params, setParam } = useSimStore();

  return (
    <section className="control-panel">
      <div className="control-list">
        <label className="control-item">
          <div className="control-item-top">
            <span>環境収容力 (K)</span>
            <strong>{params.carryingCapacity}</strong>
          </div>
          <input
            type="range"
            min={20}
            max={150}
            value={params.carryingCapacity}
            onChange={(e) => setParam("carryingCapacity", Number(e.target.value))}
          />
        </label>

        <label className="control-item">
          <div className="control-item-top">
            <span>幼若死亡率係数</span>
            <strong>{params.kittenMortalityBoost.toFixed(1)}</strong>
          </div>
          <input
            type="range"
            min={0.5}
            max={3}
            step={0.1}
            value={params.kittenMortalityBoost}
            onChange={(e) => setParam("kittenMortalityBoost", Number(e.target.value))}
          />
        </label>
      </div>
    </section>
  );
}