import { create } from "zustand";
import type { SimParams, SimWeekState } from "../../types/sim";
import { createInitialState } from "./initialState";
import { stepSimulation } from "./simEngine";

type SimStore = SimWeekState & {
  nextWeek: () => void;
  reset: () => void;
  setParam: <K extends keyof SimParams>(key: K, value: SimParams[K]) => void;
};

export const useSimStore = create<SimStore>((set, get) => ({
  ...createInitialState(),

  nextWeek: () => {
    const state = get();
    set(stepSimulation(state));
  },

  reset: () => {
    set(createInitialState());
  },

  setParam: (key, value) => {
    set((state) => ({
      params: {
        ...state.params,
        [key]: value,
      },
    }));
  },
}));