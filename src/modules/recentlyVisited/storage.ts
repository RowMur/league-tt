import { useSyncExternalStore } from "react";

const LOCAL_STORAGE_KEY = "recently-visited";
const MAX_ITEMS = 5;

export type RecentlyVisitedItem = {
  display: string;
  link: string;
};

let recentlyVisited: RecentlyVisitedItem[] = [];
const listeners: (() => void)[] = [];

export const recentlyVisitedStore = {
  get: (): RecentlyVisitedItem[] => {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    recentlyVisited.slice(0, recentlyVisited.length);

    const parsed = stored ? JSON.parse(stored) : [];
    for (const item of parsed) {
      if (
        !recentlyVisited.some((i) => i.link === item.link) &&
        recentlyVisited.length < MAX_ITEMS
      ) {
        recentlyVisited.push(item);
      }
    }
    return recentlyVisited;
  },
  add: (item: RecentlyVisitedItem) => {
    if (typeof window === "undefined") return;
    const current = recentlyVisitedStore.get();
    const updated = [
      item,
      ...current.filter((i) => i.link !== item.link),
    ].slice(0, MAX_ITEMS);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    recentlyVisited = updated;
    listeners.forEach((listener) => listener());
  },
  subscribe: (listener: () => void) => {
    listeners.push(listener);
    return () => {
      const index = listeners.indexOf(listener);
      if (index !== -1) {
        listeners.splice(index, 1);
      }
    };
  },
  remove: (link: string) => {
    if (typeof window === "undefined") return;
    const current = recentlyVisitedStore.get();
    const updated = current.filter((i) => i.link !== link);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    recentlyVisited = updated;
    listeners.forEach((listener) => listener());
  },
};

export const useRecentlyVisited = () => {
  return useSyncExternalStore(
    recentlyVisitedStore.subscribe,
    recentlyVisitedStore.get,
    () => undefined,
  );
};
