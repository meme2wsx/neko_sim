export type Sex = "male" | "female";

export type FemalePhase =
  | "anestrus"
  | "estrus"
  | "pregnant"
  | "lactating"
  | "weaning";

export type CatNode = {
  id: number;
  sex: Sex;
  ageWeeks: number;
  alive: boolean;
  mature: boolean;

  dominance?: number;

  phase?: FemalePhase;
  pregnancyCounter?: number;
};