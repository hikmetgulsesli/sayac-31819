export interface CounterState {
  count: number;
  lastUpdated: Date | null;
}

export interface CounterActions {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export type CounterController = CounterState & CounterActions;

export interface StorageData {
  count: number;
  lastUpdated: string;
}

export const STORAGE_KEY = 'sayac-31819-counter';
