import { PlayersTable } from "@/app/leagues/[leagueCode]/competitions/[competitionSlug]/teams/[teamSlug]/_components/PlayersTable";
import { ResultsTable } from "@/app/leagues/[leagueCode]/competitions/[competitionSlug]/teams/[teamSlug]/_components/ResultsTable";
import { Breadcrumb } from "@/components/Breadcrumb";
import { getTeamBySlug } from "@/modules/data/teamBySlug";
import { RecentlyVisitedTracker } from "@/modules/recentlyVisited/RecentlyVisitedTracker";
import { teamLink } from "@/utils/urls";
import { notFound } from "next/dist/client/components/navigation";
import { Suspense } from "react";

type Params = {
  leagueCode: string;
  competitionSlug: string;
  teamSlug: string;
};

type Props = {
  params: Promise<Params>;
};

const TeamPage = async (props: Props) => {
  const { leagueCode, teamSlug, competitionSlug } = await props.params;
  const teamData = await getTeamBySlug(leagueCode, competitionSlug, teamSlug);
  if (!teamData) {
    return notFound();
  }
  const { division, team, tenant } = teamData;

  return (
    <>
      <RecentlyVisitedTracker
        item={{
          display: team.name,
          link: teamLink(tenant, division, team),
        }}
      />
      <main>
        <h1>{team.name}</h1>
        <Breadcrumb
          crumbs={[
            {
              label: "All Leagues",
              href: "/",
            },
            {
              label: tenant.name,
              href: `/leagues/${tenant.code}`,
            },
            {
              label: team.fullName,
            },
          ]}
        />

        <h2>Players</h2>
        <Suspense fallback={<p>Loading players...</p>}>
          <PlayersTable tenant={tenant} division={division} team={team} />
        </Suspense>

        <h2>Results</h2>
        <Suspense fallback={<p>Loading results...</p>}>
          <ResultsTable tenant={tenant} division={division} team={team} />
        </Suspense>
      </main>
    </>
  );
};

export default TeamPage;
