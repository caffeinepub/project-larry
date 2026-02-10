import { create } from 'zustand';
import type { TVDescriptor } from '../crossplatformcode/types';

interface SelectedTvState {
  selectedTv: TVDescriptor | null;
  setSelectedTv: (tv: TVDescriptor | null) => void;
}

export const useSelectedTv = create<SelectedTvState>((set) => ({
  selectedTv: null,
  setSelectedTv: (tv) => set({ selectedTv: tv }),
}));
