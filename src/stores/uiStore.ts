import { atom } from 'nanostores';
import type { AgeGroupId, SopId } from '../data/types';

export interface TourSheetState {
  isOpen: boolean;
  preselectedAge: AgeGroupId;
}

export const tourSheetStore = atom<TourSheetState>({
  isOpen: false,
  preselectedAge: 'toddler',
});

export const activeSopStore = atom<SopId | null>(null);

export function openTourSheet(age?: AgeGroupId): void {
  if (activeSopStore.get() !== null) {
    activeSopStore.set(null);
  }

  tourSheetStore.set({
    isOpen: true,
    preselectedAge: age ?? tourSheetStore.get().preselectedAge,
  });
}

export function closeTourSheet(): void {
  tourSheetStore.set({
    ...tourSheetStore.get(),
    isOpen: false,
  });
}

export function openSopSheet(id: SopId): void {
  if (tourSheetStore.get().isOpen) {
    closeTourSheet();
  }

  activeSopStore.set(id);
}

export function closeSopSheet(): void {
  activeSopStore.set(null);
}
