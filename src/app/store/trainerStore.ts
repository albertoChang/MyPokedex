import { create } from "zustand";

export interface TrainerData {
  fullName: string;
  age: string;
  email: string;
  district: string;
  favoriteType: string;
}

interface TrainerStore {
  trainer: TrainerData | null;
  setTrainer: (data: TrainerData) => void;
  reset: () => void;
}

export const useTrainerStore = create<TrainerStore>((set) => ({
  trainer: null,
  setTrainer: (data) => set({ trainer: data }),
  reset: () => set({ trainer: null }),
}));
