import { DateDisplay } from "@/components/Date";
import { fetchTeamStats } from "@/modules/data/requests";
import { Division, Standing, Tenant } from "@/modules/data/types";
import { teamLink } from "@/utils/urls";
import Link from "next/link";

type Props = {
  tenant: Tenant;
  division: Division;
  team: Standing;
};

export const ResultsTable = async (props: Props) => {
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
          <th className="text-left">Date</th>
          <th className="text-left">Opponent</th>
          <th className="text-right">
            <span className="hidden sm:block">Home/Away</span>
            <span className="block sm:hidden">H/A</span>
          </th>
          <th className="text-right">Score</th>
          <th className="text-right hidden sm:table-cell">POTM</th>
        </tr>
      </thead>
      <tbody>
        {teamStats.results.map((result) => (
          <tr key={result.date}>
            <td className="text-left">
              <DateDisplay date={result.date} />
            </td>
            <td className="text-left">
              <Link
                href={teamLink(tenant, division, {
                  name: result.versus.value,
                })}
              >
                {result.versus.value}
              </Link>
            </td>
            <td className="text-right">
              <span className="hidden sm:block">
                {result.home ? "Home" : "Away"}
              </span>
              <span className="block sm:hidden">{result.home ? "H" : "A"}</span>
            </td>
            <td
              className={`text-right ${result.for > result.against ? "win" : result.against > result.for ? "loss" : ""}`}
            >
              {result.for}-{result.against}
            </td>
            <td className="text-right hidden sm:table-cell">{result.potm}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
