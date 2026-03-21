import { fetchTeamStats } from "@/modules/data/requests";
import { Division, Standing, Tenant } from "@/modules/data/types";
import { playerLink } from "@/utils/urls";
import Link from "next/link";

type Props = {
  tenant: Tenant;
  division: Division;
  team: Standing;
};

export const PlayersTable = async (props: Props) => {
  const { tenant, division, team } = props;
  const teamStats = await fetchTeamStats(
    tenant.host,
    division.competitionId,
    team.teamId,
  );

  return (
    <table>
      <thead>
        <tr>
          <th className="text-left">Name</th>
          <th className="text-right hidden sm:table-cell">Played</th>
          <th className="text-right hidden sm:table-cell">Won</th>
          <th className="text-right table-cell sm:hidden">W/L</th>
          <th className="text-right">POTM</th>
          <th className="text-right">Average</th>
        </tr>
      </thead>
      <tbody>
        {teamStats.players.map((player) => (
          <tr key={player.id}>
            <td className="text-left">
              <Link href={playerLink(tenant, division, team, player)}>
                {player.name}
              </Link>
            </td>
            <td className="text-right hidden sm:table-cell">{player.played}</td>
            <td className="text-right hidden sm:table-cell">{player.won}</td>
            <td className="text-right table-cell sm:hidden">
              {player.won}/{player.played - player.won}
            </td>
            <td className="text-right">{player.potm}</td>
            <td className="text-right">{player.average.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
