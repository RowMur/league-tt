"use client";

import { Tenant } from "@/modules/data/types";
import Link from "next/link";
import { useState } from "react";

type Props = {
  tenants: Tenant[];
};

export const LeaguesSection = (props: Props) => {
  const [searchTerm, setSearchTerm] = useState("");

  const matchingTenants = props.tenants.filter((tenant) =>
    tenant.league.name
      .split(" ")
      .some((word) => word.toLowerCase().startsWith(searchTerm.toLowerCase())),
  );

  return (
    <>
      <input
        type="text"
        placeholder="Search leagues..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        {matchingTenants.map((tenant) => (
          <li key={tenant.league.id}>
            <Link href={`/leagues/${tenant.code}`}>{tenant.league.name}</Link>
          </li>
        ))}
      </ul>
    </>
  );
};
