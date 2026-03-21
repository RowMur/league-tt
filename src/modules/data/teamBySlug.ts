import { fetchPublishedStandings } from "@/modules/data/requests";
import { getTenantByLeagueCode } from "@/modules/data/tenantByLeagueCode";
import { kebabCase } from "@/utils/kebabCase";

export const getTeamBySlug = async (
  leagueCode: string,
  competitionSlug: string,
  teamSlug: string,
) => {
  const tenant = await getTenantByLeagueCode(leagueCode);
  if (!tenant) {
    return undefined;
  }

  const standings = await fetchPublishedStandings(tenant.host);
  const teamData = findTeam(competitionSlug, teamSlug, standings);
  if (!teamData) {
    return undefined;
  }
  const { division, team } = teamData;
  return { division, team, tenant };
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
