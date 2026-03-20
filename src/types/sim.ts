import type { CatNode } from "./cat";

export type StatsPoint = {
  week: number;
  total: number;
  male: number;
  female: number;
  kittens: number;
};

export type SimParams = {
  litterMin: number;
  litterMax: number;
  carryingCapacity: number;
  kittenMortalityBoost: number;
  breedingWeeks: number;
};

export type SimWeekState = {
  week: number;
  breeding: boolean;
  cats: CatNode[];
  log: string[];
  history: StatsPoint[];
  params: SimParams;
};