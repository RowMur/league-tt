import { Breadcrumb } from "@/components/Breadcrumb";
import {
  fetchPublishedStandings,
  fetchTeamStats,
} from "@/modules/data/requests";
import { getTenantByLeagueCode } from "@/modules/data/tenantByLeagueCode";
import { kebabCase } from "@/utils/kebabCase";
import { teamLink } from "@/utils/teamLink";
import { notFound } from "next/dist/client/components/navigation";
import Link from "next/link";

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

  const teamStats = await fetchTeamStats(
    tenant.host,
    division.competitionId,
    team.teamId,
  );

  return (
    <main>
      <h1>{teamStats.name}</h1>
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
      <table>
        <thead>
          <tr>
            <th className="align-left">Name</th>
            <th className="align-right mobile-hidden">Played</th>
            <th className="align-right mobile-hidden">Won</th>
            <th className="align-right mobile-only">W/L</th>
            <th className="align-right">POTM</th>
            <th className="align-right">Average</th>
          </tr>
        </thead>
        <tbody>
          {teamStats.players.map((player) => (
            <tr key={player.id}>
              <td className="align-left">{player.name}</td>
              <td className="align-right mobile-hidden">{player.played}</td>
              <td className="align-right mobile-hidden">{player.won}</td>
              <td className="align-right mobile-only">
                {player.won}/{player.played - player.won}
              </td>
              <td className="align-right">{player.potm}</td>
              <td className="align-right">{player.average.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Results</h2>
      <table>
        <thead>
          <tr>
            <th className="align-left">Date</th>
            <th className="align-left">Opponent</th>
            <th className="align-right">
              <span className="mobile-hidden">Home/Away</span>
              <span className="mobile-only">H/A</span>
            </th>
            <th className="align-right">Score</th>
            <th className="align-right mobile-hidden">POTM</th>
          </tr>
        </thead>
        <tbody>
          {teamStats.results.map((result) => (
            <tr key={result.date}>
              <td className="align-left">
                {new Date(result.date).toLocaleDateString()}
              </td>
              <td className="align-left">
                <Link
                  href={teamLink(tenant, division, {
                    name: result.versus.value,
                  })}
                >
                  {result.versus.value}
                </Link>
              </td>
              <td className="align-right">
                <span className="mobile-hidden">
                  {result.home ? "Home" : "Away"}
                </span>
                <span className="mobile-only">{result.home ? "H" : "A"}</span>
              </td>
              <td
                className={`align-right ${result.for > result.against ? "win" : result.against > result.for ? "loss" : ""}`}
              >
                {result.for}-{result.against}
              </td>
              <td className="align-right mobile-hidden">{result.potm}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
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
