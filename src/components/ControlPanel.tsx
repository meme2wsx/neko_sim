import { useSimStore } from "../features/sim/simStore";

export default function ControlPanel() {
  const { params, setParam } = useSimStore();

  return (
    <section className="panel panel--compact control-panel">
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">Controls</p>
          <h2>パラメータ調整</h2>
        </div>
      </div>

      <div className="control-list">
        <label className="control-item">
          <div className="control-item-top">
            <span>出産数（最小） default: 3</span>
            <strong>{params.litterMin}</strong>
          </div>
          <input
            type="range"
            min={1}
            max={6}
            value={params.litterMin}
            onChange={(e) => setParam("litterMin", Number(e.target.value))}
          />
        </label>

        <label className="control-item">
          <div className="control-item-top">
            <span>出産数（最大） default: 6</span>
            <strong>{params.litterMax}</strong>
          </div>
          <input
            type="range"
            min={3}
            max={10}
            value={params.litterMax}
            onChange={(e) => setParam("litterMax", Number(e.target.value))}
          />
        </label>

        <label className="control-item">
          <div className="control-item-top">
            <span>キャパシティ default: 60</span>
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
            <span>子猫死亡倍率 default: 1.0</span>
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

        <label className="control-item">
          <div className="control-item-top">
            <span>繁殖期間（週） default: 39</span>
            <strong>{params.breedingWeeks}</strong>
          </div>
          <input
            type="range"
            min={10}
            max={52}
            value={params.breedingWeeks}
            onChange={(e) => setParam("breedingWeeks", Number(e.target.value))}
          />
        </label>
      </div>
    </section>
  );
}