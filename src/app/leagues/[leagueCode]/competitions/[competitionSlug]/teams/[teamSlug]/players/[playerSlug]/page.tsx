import { Breadcrumb } from "@/components/Breadcrumb";
import { DateDisplay } from "@/components/Date";
import { SetDisplay } from "@/components/Set";
import { fetchPlayerStats, fetchTeamStats } from "@/modules/data/requests";
import { getTeamBySlug } from "@/modules/data/teamBySlug";
import { RecentlyVisitedTracker } from "@/modules/recentlyVisited/RecentlyVisitedTracker";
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

  const player = teamStats.players.find((p) => getPlayerSlug(p) === playerSlug);
  if (!player) {
    return notFound();
  }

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
                <th className="text-left">Date</th>
                <th className="text-left">Opponent</th>
                <th className="text-left hidden sm:table-cell">Team</th>
                <th className="text-left hidden lg:table-cell">Sets</th>
                <th className="text-right">Score</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result) => (
                <tr key={result.setId}>
                  <td className="text-left">
                    <DateDisplay date={result.date} />
                  </td>
                  <td className="text-left">{result.opponent.value}</td>
                  <td className="text-left hidden sm:table-cell">
                    {result.versus.value}
                  </td>
                  <td className="gap-4 hidden lg:flex">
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
                    className={`text-right text-nowrap ${result.for > result.against ? "win" : result.against > result.for ? "loss" : ""}`}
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
