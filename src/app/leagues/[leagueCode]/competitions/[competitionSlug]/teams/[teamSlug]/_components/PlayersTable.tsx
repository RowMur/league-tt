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
            <td className="align-left">
              <Link href={playerLink(tenant, division, team, player)}>
                {player.name}
              </Link>
            </td>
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
  );
};
