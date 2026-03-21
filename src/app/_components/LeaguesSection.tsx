"use client";

import { Results } from "@/app/_components/Results";
import { Tenant } from "@/modules/data/types";
import { Suspense, useState } from "react";

type Props = {
  tenants: Promise<Tenant[]>;
};

export const LeaguesSection = (props: Props) => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <input
        type="text"
        placeholder="Search leagues..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        <Suspense fallback={<div>Loading leagues...</div>}>
          <Results searchTerm={searchTerm} tenants={props.tenants} />
        </Suspense>
      </ul>
    </>
  );
};
