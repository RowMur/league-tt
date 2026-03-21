import { Division, Tenant } from "@/modules/data/types";
import { teamLink } from "@/utils/teamLink";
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
                  <th className="align-left">#</th>
                  <th className="align-left">Name</th>
                  <th className="align-right mobile-hidden">Played</th>
                  <th className="align-right mobile-hidden">Won</th>
                  <th className="align-right mobile-hidden">Drawn</th>
                  <th className="align-right mobile-hidden">Lost</th>
                  <th className="align-right mobile-only">W/D/L</th>
                  <th className="align-right">Points</th>
                </tr>
              </thead>
              <tbody>
                {division.standings.map((team, index) => (
                  <tr key={team.entrantId}>
                    <td className="align-left">{index + 1}</td>
                    <td className="align-left">
                      <Link href={teamLink(props.tenant, division, team)}>
                        {team.name}
                      </Link>
                    </td>
                    <td className="align-right mobile-hidden">{team.played}</td>
                    <td className="align-right mobile-hidden">{team.won}</td>
                    <td className="align-right mobile-hidden">{team.drawn}</td>
                    <td className="align-right mobile-hidden">{team.lost}</td>
                    <td className="align-right mobile-only">
                      {team.won}/{team.drawn}/{team.lost}
                    </td>
                    <td className="align-right">{team.points}</td>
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
