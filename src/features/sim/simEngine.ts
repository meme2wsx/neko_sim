import type { SimWeekState } from "../../types/sim";

function isBreedingWeek(week: number): boolean {
  return (week % 52) < 39;
}

export function stepSimulation(state: SimWeekState): SimWeekState {
  const nextWeek = state.week + 1;
  const breeding = isBreedingWeek(nextWeek);

  let log: string[] = [`今週ログ <${breeding ? "繁殖期" : "非繁殖期"}>`];

  let cats = state.cats.map((cat) => {
    const ageWeeks = cat.ageWeeks + 1;
    const mature = ageWeeks >= 32;

    if (cat.sex === "male") {
      return {
        ...cat,
        ageWeeks,
        mature,
        dominance: Math.min(1, (ageWeeks - 32) / 64),
      };
    }

    let phase = cat.phase ?? "anestrus";

    if (mature && breeding && phase === "anestrus") {
      phase = "estrus";
    }

    return {
      ...cat,
      ageWeeks,
      mature,
      phase,
    };
  });

  const males = cats.filter((c) => c.sex === "male" && c.mature);
  const estrusFemales = cats.filter(
    (c) => c.sex === "female" && c.mature && c.phase === "estrus"
  );

  log.push(`成熟オス: ${males.length}`);
  log.push(`発情中メス: ${estrusFemales.length}`);

  if (breeding && males.length > 0 && estrusFemales.length > 0) {
    cats = cats.map((c) =>
      c.phase === "estrus"
        ? { ...c, phase: "pregnant", pregnancyCounter: 0 }
        : c
    );

    log.push("妊娠イベント発生");
  }

  return {
    week: nextWeek,
    breeding,
    cats,
    log,
  };
}