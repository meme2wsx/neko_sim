import type { CatNode, FemalePhase } from "../../types/cat";
import type { SimParams, SimWeekState, StatsPoint } from "../../types/sim";

function isBreedingWeek(week: number, breedingWeeks: number): boolean {
  return (week % 52) < breedingWeeks;
}

function randomInt(min: number, max: number): number {
  const safeMin = Math.min(min, max);
  const safeMax = Math.max(min, max);
  return Math.floor(Math.random() * (safeMax - safeMin + 1)) + safeMin;
}

function randomSex(): "male" | "female" {
  return Math.random() < 0.5 ? "male" : "female";
}

function createKitten(id: number): CatNode {
  const sex = randomSex();

  return {
    id,
    sex,
    ageWeeks: 0,
    alive: true,
    mature: false,
    dominance: sex === "male" ? 0 : undefined,
    phase: sex === "female" ? "anestrus" : undefined,
    pregnancyCounter: sex === "female" ? 0 : undefined,
  };
}

function getNextCatId(cats: CatNode[]): number {
  return cats.reduce((maxId, cat) => Math.max(maxId, cat.id), 0) + 1;
}

type FemaleUpdateResult = {
  cat: CatNode;
  gaveBirth: boolean;
  litterSize: number;
};

function updateFemale(cat: CatNode, breeding: boolean, params: SimParams): FemaleUpdateResult {
  const ageWeeks = cat.ageWeeks + 1;
  const mature = ageWeeks >= 32;

  let phase: FemalePhase = cat.phase ?? "anestrus";
  let pregnancyCounter = (cat.pregnancyCounter ?? 0) + 1;

  if (!mature) {
    return {
      cat: {
        ...cat,
        ageWeeks,
        mature,
        phase: "anestrus",
        pregnancyCounter: 0,
      },
      gaveBirth: false,
      litterSize: 0,
    };
  }

  if (!breeding) {
    return {
      cat: {
        ...cat,
        ageWeeks,
        mature,
        phase: "anestrus",
        pregnancyCounter: 0,
      },
      gaveBirth: false,
      litterSize: 0,
    };
  }

  switch (phase) {
    case "pregnant":
      if (pregnancyCounter >= 9) {
        const litterSize = randomInt(params.litterMin, params.litterMax);

        return {
          cat: {
            ...cat,
            ageWeeks,
            mature,
            phase: "lactating",
            pregnancyCounter: 0,
          },
          gaveBirth: true,
          litterSize,
        };
      }
      break;

    case "lactating":
      if (pregnancyCounter >= 7) {
        return {
          cat: {
            ...cat,
            ageWeeks,
            mature,
            phase: "weaning",
            pregnancyCounter: 0,
          },
          gaveBirth: false,
          litterSize: 0,
        };
      }
      break;

    case "weaning":
      if (pregnancyCounter >= 4) {
        return {
          cat: {
            ...cat,
            ageWeeks,
            mature,
            phase: "estrus",
            pregnancyCounter: 0,
          },
          gaveBirth: false,
          litterSize: 0,
        };
      }
      break;

    case "anestrus":
      return {
        cat: {
          ...cat,
          ageWeeks,
          mature,
          phase: "estrus",
          pregnancyCounter: 0,
        },
        gaveBirth: false,
        litterSize: 0,
      };
  }

  return {
    cat: {
      ...cat,
      ageWeeks,
      mature,
      phase,
      pregnancyCounter,
    },
    gaveBirth: false,
    litterSize: 0,
  };
}

function updateMale(cat: CatNode): CatNode {
  const ageWeeks = cat.ageWeeks + 1;
  const mature = ageWeeks >= 32;

  return {
    ...cat,
    ageWeeks,
    mature,
    dominance: Math.min(1, Math.max(0, (ageWeeks - 32) / 64)),
  };
}

function getDeathProbability(cat: CatNode, populationSize: number, params: SimParams): number {
  const crowding =
    Math.max(0, populationSize - params.carryingCapacity) / params.carryingCapacity;

  let base = 0.01;

  if (cat.ageWeeks < 10) {
    base = 0.08 * params.kittenMortalityBoost;
  } else if (cat.ageWeeks > 260) {
    base = 0.04;
  }

  return Math.min(0.95, base + crowding * 0.15);
}

function applyMortality(cats: CatNode[], log: string[], params: SimParams): CatNode[] {
  const survivors: CatNode[] = [];
  let deaths = 0;

  for (const cat of cats) {
    if (cat.ageWeeks > 312) {
      deaths += 1;
      log.push(`猫 #${cat.id} は高齢で退場`);
      continue;
    }

    const deathProbability = getDeathProbability(cat, cats.length, params);

    if (Math.random() < deathProbability) {
      deaths += 1;
      log.push(`猫 #${cat.id} が死亡`);
      continue;
    }

    survivors.push(cat);
  }

  log.push(`今週の死亡数: ${deaths}`);
  return survivors;
}

function buildStatsPoint(week: number, cats: CatNode[]): StatsPoint {
  return {
    week,
    total: cats.length,
    male: cats.filter((c) => c.sex === "male").length,
    female: cats.filter((c) => c.sex === "female").length,
    kittens: cats.filter((c) => c.ageWeeks < 10).length,
  };
}

export function stepSimulation(state: SimWeekState): SimWeekState {
  const nextWeek = state.week + 1;
  const breeding = isBreedingWeek(nextWeek, state.params.breedingWeeks);

  const log: string[] = [`今週のできこと <${breeding ? "繁殖期" : "非繁殖期"}>`];

  let nextId = getNextCatId(state.cats);
  const newborns: CatNode[] = [];

  let cats = state.cats.map((cat) => {
    if (cat.sex === "male") {
      return updateMale(cat);
    }

    const result = updateFemale(cat, breeding, state.params);

    if (result.gaveBirth) {
      log.push(`メス #${cat.id} が ${result.litterSize} 匹出産`);

      for (let i = 0; i < result.litterSize; i++) {
        newborns.push(createKitten(nextId));
        nextId += 1;
      }
    }

    return result.cat;
  });

  if (newborns.length > 0) {
    cats = [...cats, ...newborns];
    log.push(`今週生まれた子猫: ${newborns.length}`);
  }

  cats = applyMortality(cats, log, state.params);

  const males = cats.filter((c) => c.alive && c.sex === "male" && c.mature);
  const estrusFemales = cats.filter(
    (c) => c.alive && c.sex === "female" && c.mature && c.phase === "estrus"
  );

  log.push(`成熟オス: ${males.length}`);
  log.push(`発情中メス: ${estrusFemales.length}`);
  log.push(`総個体数: ${cats.length}`);

  if (breeding && males.length > 0 && estrusFemales.length > 0) {
    const pregnancies = estrusFemales
      .slice(0, Math.min(2, estrusFemales.length))
      .map((f) => f.id);

    cats = cats.map((cat) =>
      pregnancies.includes(cat.id)
        ? { ...cat, phase: "pregnant", pregnancyCounter: 0 }
        : cat
    );

    log.push(`妊娠成立: ${pregnancies.length}`);
  }

  const stats = buildStatsPoint(nextWeek, cats);
  const history = [...state.history, stats].slice(-200);

  return {
    week: nextWeek,
    breeding,
    cats,
    log,
    history,
    params: state.params,
  };
}