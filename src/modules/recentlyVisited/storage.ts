const LOCAL_STORAGE_KEY = "recently-visited";
const MAX_ITEMS = 5;

export type RecentlyVisitedItem = {
  display: string;
  link: string;
};

export const getRecentlyVisited = (): RecentlyVisitedItem[] => {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const addRecentlyVisited = (item: RecentlyVisitedItem) => {
  if (typeof window === "undefined") return;
  const current = getRecentlyVisited();
  const updated = [item, ...current.filter((i) => i.link !== item.link)].slice(
    0,
    MAX_ITEMS,
  );
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
};
