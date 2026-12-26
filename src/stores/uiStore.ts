import { atom } from 'nanostores';
import type { AgeGroupId, SopId, VisitSlotId } from '../data/types';

export interface TourSheetState {
  isOpen: boolean;
  preselectedAge: AgeGroupId;
  preselectedVisitSlot: VisitSlotId;
}

export const tourSheetStore = atom<TourSheetState>({
  isOpen: false,
  preselectedAge: 'toddler',
  preselectedVisitSlot: 'weekday-morning',
});

export const activeSopStore = atom<SopId | null>(null);

export function openTourSheet(age?: AgeGroupId, visitSlot?: VisitSlotId): void {
  if (activeSopStore.get() !== null) {
    activeSopStore.set(null);
  }

  const current = tourSheetStore.get();
  tourSheetStore.set({
    isOpen: true,
    preselectedAge: age ?? current.preselectedAge,
    preselectedVisitSlot: visitSlot ?? current.preselectedVisitSlot,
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
