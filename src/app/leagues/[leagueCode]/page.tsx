import { Breadcrumb } from "@/components/Breadcrumb";
import { fetchPublishedStandings } from "@/modules/data/requests";
import { getTenantByLeagueCode } from "@/modules/data/tenantByLeagueCode";
import { kebabCase } from "@/utils/kebabCase";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = {
  leagueCode: string;
};

type Props = {
  params: Promise<Params>;
};

const LeaguePage = async (props: Props) => {
  const { leagueCode } = await props.params;

  const tenant = await getTenantByLeagueCode(leagueCode);
  if (!tenant) {
    return notFound();
  }

  const standings = await fetchPublishedStandings(tenant.host);

  return (
    <main>
      <h1>{tenant.name}</h1>
      <Breadcrumb
        crumbs={[
          {
            label: "All Leagues",
            href: "/",
          },
          {
            label: tenant.name,
          },
        ]}
      />

      {standings.length > 0 ? (
        standings.map((division) => (
          <div key={division.name}>
            <h2>{division.name}</h2>
            <table>
              <thead>
                <tr>
                  <th className="align-left">#</th>
                  <th className="align-left">Name</th>
                  <th className="align-right">Played</th>
                  <th className="align-right">Won</th>
                  <th className="align-right">Drawn</th>
                  <th className="align-right">Lost</th>
                  <th className="align-right">Points</th>
                </tr>
              </thead>
              <tbody>
                {division.standings.map((team, index) => (
                  <tr key={team.entrantId}>
                    <td className="align-left">{index + 1}</td>
                    <td className="align-left">
                      <Link
                        href={`/leagues/${tenant.code}/competitions/${kebabCase(division.competition)}/teams/${kebabCase(team.name)}`}
                      >
                        {team.name}
                      </Link>
                    </td>
                    <td className="align-right">{team.played}</td>
                    <td className="align-right">{team.won}</td>
                    <td className="align-right">{team.drawn}</td>
                    <td className="align-right">{team.lost}</td>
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
    </main>
  );
};

export default LeaguePage;
