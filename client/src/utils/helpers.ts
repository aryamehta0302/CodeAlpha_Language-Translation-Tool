import { HistoryItem } from '../types/index.js';

const HISTORY_STORAGE_KEY = 'translation_history';

export const getFromLocalStorage = (key: string): HistoryItem[] => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

export const saveToLocalStorage = (key: string, data: HistoryItem[]): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const addToHistory = (item: Omit<HistoryItem, 'id' | 'timestamp'>): HistoryItem => {
  const newItem: HistoryItem = {
    ...item,
    id: Date.now().toString(),
    timestamp: Date.now(),
  };

  const history = getFromLocalStorage(HISTORY_STORAGE_KEY);
  const updatedHistory = [newItem, ...history].slice(0, 50); // Keep last 50 items
  saveToLocalStorage(HISTORY_STORAGE_KEY, updatedHistory);

  return newItem;
};

export const getHistory = (): HistoryItem[] => {
  return getFromLocalStorage(HISTORY_STORAGE_KEY);
};

export const clearHistory = (): void => {
  localStorage.removeItem(HISTORY_STORAGE_KEY);
};

export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
};
