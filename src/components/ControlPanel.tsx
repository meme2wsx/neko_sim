import { useSimStore } from "../features/sim/simStore";

export default function ControlPanel() {
  const { params, setParam } = useSimStore();

  return (
    <div className="panel">
      <h2>パラメータ調整</h2>

      <label>
        出産数（最小）
        <input
          type="range"
          min={1}
          max={6}
          value={params.litterMin}
          onChange={(e) => setParam("litterMin", Number(e.target.value))}
        />
        {params.litterMin}
      </label>

      <label>
        出産数（最大）
        <input
          type="range"
          min={3}
          max={10}
          value={params.litterMax}
          onChange={(e) => setParam("litterMax", Number(e.target.value))}
        />
        {params.litterMax}
      </label>

      <label>
        キャパ
        <input
          type="range"
          min={20}
          max={150}
          value={params.carryingCapacity}
          onChange={(e) => setParam("carryingCapacity", Number(e.target.value))}
        />
        {params.carryingCapacity}
      </label>

      <label>
        子猫死亡倍率
        <input
          type="range"
          min={0.5}
          max={3}
          step={0.1}
          value={params.kittenMortalityBoost}
          onChange={(e) => setParam("kittenMortalityBoost", Number(e.target.value))}
        />
        {params.kittenMortalityBoost.toFixed(1)}
      </label>

      <label>
        繁殖期間（週）
        <input
          type="range"
          min={10}
          max={52}
          value={params.breedingWeeks}
          onChange={(e) => setParam("breedingWeeks", Number(e.target.value))}
        />
        {params.breedingWeeks}
      </label>
    </div>
  );
}