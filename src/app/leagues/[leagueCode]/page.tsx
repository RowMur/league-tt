import { Standings } from "@/app/leagues/[leagueCode]/_components/Standings";
import { Breadcrumb } from "@/components/Breadcrumb";
import { fetchPublishedStandings } from "@/modules/data/requests";
import { getTenantByLeagueCode } from "@/modules/data/tenantByLeagueCode";
import { RecentlyVisitedTracker } from "@/modules/recentlyVisited/RecentlyVisitedTracker";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Params = {
  leagueCode: string;
};

type Props = {
  params: Promise<Params>;
};

const LeaguePage = async (props: Props) => {
  const { leagueCode } = await props.params;

  const tenant = await getTenantByLeagueCode(leagueCode);
  if (!tenant) {
    return notFound();
  }

  const standings = fetchPublishedStandings(tenant.host);

  return (
    <>
      <RecentlyVisitedTracker
        item={{
          link: `/leagues/${leagueCode}`,
          display: tenant.name,
        }}
      />
      <main>
        <h1>{tenant.name}</h1>
        <Breadcrumb
          crumbs={[
            {
              label: "All Leagues",
              href: "/",
            },
            {
              label: tenant.name,
            },
          ]}
        />

        <Suspense fallback={<div>Loading standings...</div>}>
          <Standings tenant={tenant} standings={standings} />
        </Suspense>
      </main>
    </>
  );
};

export default LeaguePage;
