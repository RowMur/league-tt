import { fetchTeamStats } from "@/modules/data/requests";
import { Division, Standing, Tenant } from "@/modules/data/types";
import { displayDate } from "@/utils/displayDate";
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
            <td className="align-left">{displayDate(result.date)}</td>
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
  );
};
