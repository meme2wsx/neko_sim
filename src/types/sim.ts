import type { CatNode } from "./cat";

export type SimWeekState = {
  week: number;
  breeding: boolean;
  cats: CatNode[];
  log: string[];
  history: StatsPoint[];
};

export type StatsPoint = {
  week: number;
  total: number;
  male: number;
  female: number;
  kittens: number;
};


