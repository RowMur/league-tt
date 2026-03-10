import { PlayersTable } from "@/app/leagues/[leagueCode]/competitions/[competitionSlug]/teams/[teamSlug]/_components/PlayersTable";
import { ResultsTable } from "@/app/leagues/[leagueCode]/competitions/[competitionSlug]/teams/[teamSlug]/_components/ResultsTable";
import { Breadcrumb } from "@/components/Breadcrumb";
import { fetchPublishedStandings } from "@/modules/data/requests";
import { getTenantByLeagueCode } from "@/modules/data/tenantByLeagueCode";
import { RecentlyVisitedTracker } from "@/modules/recentlyVisited/RecentlyVisitedTracker";
import { kebabCase } from "@/utils/kebabCase";
import { teamLink } from "@/utils/teamLink";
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
  const tenant = await getTenantByLeagueCode(leagueCode);
  if (!tenant) {
    return notFound();
  }

  const standings = await fetchPublishedStandings(tenant.host);
  const teamData = findTeam(competitionSlug, teamSlug, standings);
  if (!teamData) {
    return notFound();
  }
  const { division, team } = teamData;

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

const findTeam = (
  competition: string,
  team: string,
  standings: Awaited<ReturnType<typeof fetchPublishedStandings>>,
) => {
  for (const division of standings) {
    if (kebabCase(division.competition) !== competition) {
      continue;
    }

    for (const standing of division.standings) {
      if (kebabCase(standing.name) === team) {
        return {
          division,
          team: standing,
        };
      }
    }
  }
};

export default TeamPage;
