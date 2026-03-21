import { Tenant } from "@/modules/data/types";
import Link from "next/link";
import { use } from "react";

type Props = {
  searchTerm: string;
  tenants: Promise<Tenant[]>;
};

export const Results = (props: Props) => {
  const tenants = use(props.tenants);
  const matchingTenants = tenants.filter((tenant) =>
    tenant.league.name
      .split(" ")
      .some((word) =>
        word.toLowerCase().startsWith(props.searchTerm.toLowerCase()),
      ),
  );

  return (
    <>
      {matchingTenants.map((tenant) => (
        <li key={tenant.league.id}>
          <Link href={`/leagues/${tenant.code}`}>{tenant.league.name}</Link>
        </li>
      ))}
    </>
  );
};
