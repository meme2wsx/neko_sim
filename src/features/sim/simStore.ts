import { create } from "zustand";
import type { SimWeekState } from "../../types/sim";
import { createInitialState } from "./initialState";
import { stepSimulation } from "./simEngine";

type SimStore = SimWeekState & {
  nextWeek: () => void;
  reset: () => void;
};

export const useSimStore = create<SimStore>((set, get) => ({
  ...createInitialState(),

  nextWeek: () => {
    const state = get();
    set(stepSimulation(state));
  },

  reset: () => set(createInitialState()),
}));