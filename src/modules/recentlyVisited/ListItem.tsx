"use client";

import {
  recentlyVisitedStore,
  type RecentlyVisitedItem,
} from "@/modules/recentlyVisited/storage";
import Link from "next/link";
import { memo } from "react";

const ListItemImpl = (item: RecentlyVisitedItem) => {
  return (
    <li className="flex items-center gap-2">
      <button onClick={() => recentlyVisitedStore.remove(item.link)}>X</button>
      <Link href={item.link}>{item.display}</Link>
    </li>
  );
};

export const ListItem = memo(ListItemImpl);
