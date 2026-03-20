import type { CatNode } from "./cat";

export type SimWeekState = {
  week: number;
  breeding: boolean;
  cats: CatNode[];
  log: string[];
};