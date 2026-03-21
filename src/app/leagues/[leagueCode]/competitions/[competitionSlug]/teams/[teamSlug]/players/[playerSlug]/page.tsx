import { Breadcrumb } from "@/components/Breadcrumb";
import { SetDisplay } from "@/components/Set";
import { fetchPlayerStats, fetchTeamStats } from "@/modules/data/requests";
import { getTeamBySlug } from "@/modules/data/teamBySlug";
import { RecentlyVisitedTracker } from "@/modules/recentlyVisited/RecentlyVisitedTracker";
import { displayDate } from "@/utils/displayDate";
import { getPlayerSlug, playerLink, teamLink } from "@/utils/urls";
import { notFound } from "next/navigation";

type Params = {
  leagueCode: string;
  competitionSlug: string;
  teamSlug: string;
  playerSlug: string;
};

type Props = {
  params: Promise<Params>;
};

const PlayerPage = async (props: Props) => {
  const { leagueCode, teamSlug, competitionSlug, playerSlug } =
    await props.params;
  const teamData = await getTeamBySlug(leagueCode, competitionSlug, teamSlug);
  if (!teamData) {
    return notFound();
  }

  const teamStats = await fetchTeamStats(
    teamData.tenant.host,
    teamData.division.competitionId,
    teamData.team.teamId,
  );

  console.log("Team stats", teamStats);
  console.log("Looking for player slug", playerSlug);

  const player = teamStats.players.find((p) => getPlayerSlug(p) === playerSlug);
  if (!player) {
    return notFound();
  }

  console.log(
    "fetching with",
    teamData.tenant.host,
    teamData.team.entrantId,
    player.id,
  );
  const playerStats = await fetchPlayerStats(
    teamData.tenant.host,
    teamData.division.competitionId,
    player.id,
  );

  const results = playerStats.results.at(0)?.results;

  return (
    <>
      <RecentlyVisitedTracker
        item={{
          display: player.name,
          link: playerLink(
            teamData.tenant,
            teamData.division,
            teamData.team,
            player,
          ),
        }}
      />
      <main>
        <h1>{player.name}</h1>
        <Breadcrumb
          crumbs={[
            {
              label: "All Leagues",
              href: "/",
            },
            {
              label: teamData.tenant.name,
              href: `/leagues/${teamData.tenant.code}`,
            },
            {
              label: teamData.team.fullName,
              href: teamLink(teamData.tenant, teamData.division, teamData.team),
            },
            {
              label: player.name,
            },
          ]}
        />
        <h2>Results</h2>
        {results ? (
          <table>
            <thead>
              <tr>
                <th className="align-left">Date</th>
                <th className="align-left">Opponent</th>
                <th className="align-left">Team</th>
                <th className="align-left">Sets</th>
                <th className="align-right">Score</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result) => (
                <tr key={result.setId}>
                  <td className="align-left">{displayDate(result.date)}</td>
                  <td className="align-left">{result.opponent.value}</td>
                  <td className="align-left">{result.versus.value}</td>
                  <td className="sets">
                    {result.games.map((game, index) => (
                      <SetDisplay
                        set={game}
                        key={
                          game.for.toString() +
                          game.against.toString() +
                          index.toString()
                        }
                      />
                    ))}
                  </td>
                  <td
                    className={`align-right ${result.for > result.against ? "win" : result.against > result.for ? "loss" : ""}`}
                  >
                    {result.for} - {result.against}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No results available</p>
        )}
      </main>
    </>
  );
};

export default PlayerPage;
