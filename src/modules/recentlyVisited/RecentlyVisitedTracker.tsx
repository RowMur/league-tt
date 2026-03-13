"use client";

import {
  RecentlyVisitedItem,
  recentlyVisitedStore,
} from "@/modules/recentlyVisited/storage";
import { useEffect } from "react";

type Props = {
  item: RecentlyVisitedItem;
};

export const RecentlyVisitedTracker = ({ item }: Props) => {
  useEffect(() => {
    recentlyVisitedStore.add(item);
  }, [item]);

  return null;
};
