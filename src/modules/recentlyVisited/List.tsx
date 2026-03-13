"use client";

import { ListItem } from "@/modules/recentlyVisited/ListItem";
import { useRecentlyVisited } from "@/modules/recentlyVisited/storage";

export const List = () => {
  const recentlyVisited = useRecentlyVisited();

  if (typeof recentlyVisited === "undefined") {
    return <p>Loading...</p>;
  }

  if (recentlyVisited.length === 0) {
    return <p>No recently visited items.</p>;
  }

  return (
    <ul>
      {recentlyVisited.map((item) => (
        <ListItem key={item.link} {...item} />
      ))}
    </ul>
  );
};
