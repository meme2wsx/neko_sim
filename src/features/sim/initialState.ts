import type { CatNode } from "../../types/cat";
import type { SimWeekState } from "../../types/sim";

function createInitialCats(count = 10): CatNode[] {
  return Array.from({ length: count }, (_, i) => {
    const female = i % 2 === 0;
    const ageWeeks = 20 + Math.floor(Math.random() * 60);

    return {
      id: i + 1,
      sex: female ? "female" : "male",
      ageWeeks,
      alive: true,
      mature: ageWeeks >= 32,
      dominance: female ? undefined : Math.min(1, Math.max(0, (ageWeeks - 32) / 64)),
      phase: female ? "anestrus" : undefined,
      pregnancyCounter: female ? 0 : undefined,
    };
  });
}

export function createInitialState(): SimWeekState {
  return {
    week: 0,
    breeding: true,
    cats: createInitialCats(),
    totalDeaths: 0,
    log: ["初期化完了"],
    history: [],
    params: {
      litterSize: 5,
      carryingCapacity: 60,
      kittenMortalityBoost: 1.0,
      breedingWeeks: 39,
    },
  };
}