"use client";

import { getRecentlyVisited } from "@/modules/recentlyVisited/storage";
import dynamic from "next/dynamic";
import Link from "next/link";

const RecentlyVisitedSection = () => {
  const recentlyVisited = getRecentlyVisited();
  if (recentlyVisited.length === 0) {
    return null;
  }

  return (
    <section>
      <h2>Recently Visited</h2>
      <ul>
        {recentlyVisited.map((item) => (
          <li key={item.link}>
            <Link href={item.link}>{item.display}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default dynamic(() => Promise.resolve(RecentlyVisitedSection), {
  ssr: false,
});
