import { Division, Tenant } from "@/modules/data/types";
import { teamLink } from "@/utils/urls";
import Link from "next/link";
import { use } from "react";

type Props = {
  tenant: Tenant;
  standings: Promise<Division[]>;
};

export const Standings = (props: Props) => {
  const standings = use(props.standings);
  return (
    <>
      {standings.length > 0 ? (
        standings.map((division) => (
          <div key={division.name}>
            <h2>{division.name}</h2>
            <table>
              <thead>
                <tr>
                  <th className="text-left">#</th>
                  <th className="text-left">Name</th>
                  <th className="text-right hidden sm:table-cell">Played</th>
                  <th className="text-right hidden sm:table-cell">Won</th>
                  <th className="text-right hidden sm:table-cell">Drawn</th>
                  <th className="text-right hidden sm:table-cell">Lost</th>
                  <th className="text-right table-cell sm:hidden">W/D/L</th>
                  <th className="text-right">Points</th>
                </tr>
              </thead>
              <tbody>
                {division.standings.map((team, index) => (
                  <tr key={team.entrantId}>
                    <td className="text-left">{index + 1}</td>
                    <td className="text-left">
                      <Link href={teamLink(props.tenant, division, team)}>
                        {team.name}
                      </Link>
                    </td>
                    <td className="text-right hidden sm:table-cell">
                      {team.played}
                    </td>
                    <td className="text-right hidden sm:table-cell">
                      {team.won}
                    </td>
                    <td className="text-right hidden sm:table-cell">
                      {team.drawn}
                    </td>
                    <td className="text-right hidden sm:table-cell">
                      {team.lost}
                    </td>
                    <td className="text-right table-cell sm:hidden">
                      {team.won}/{team.drawn}/{team.lost}
                    </td>
                    <td className="text-right">{team.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))
      ) : (
        <div>No standings available</div>
      )}
    </>
  );
};
