"use client";

import {
  addRecentlyVisited,
  RecentlyVisitedItem,
} from "@/modules/recentlyVisited/storage";
import { useEffect } from "react";

type Props = {
  item: RecentlyVisitedItem;
};

export const RecentlyVisitedTracker = ({ item }: Props) => {
  useEffect(() => {
    addRecentlyVisited(item);
  }, [item]);

  return null;
};
