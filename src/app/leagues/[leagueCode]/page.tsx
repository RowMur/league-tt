import { Breadcrumb } from "@/components/Breadcrumb";
import { fetchPublishedStandings } from "@/modules/data/requests";
import { getTenantByLeagueCode } from "@/modules/data/tenantByLeagueCode";
import { RecentlyVisitedTracker } from "@/modules/recentlyVisited/RecentlyVisitedTracker";
import { teamLink } from "@/utils/teamLink";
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
    <>
      <RecentlyVisitedTracker
        item={{
          link: `/leagues/${leagueCode}`,
          display: tenant.name,
        }}
      />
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
                        <Link href={teamLink(tenant, division, team)}>
                          {team.name}
                        </Link>
                      </td>
                      <td className="align-right mobile-hidden">
                        {team.played}
                      </td>
                      <td className="align-right mobile-hidden">{team.won}</td>
                      <td className="align-right mobile-hidden">
                        {team.drawn}
                      </td>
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
      </main>
    </>
  );
};

export default LeaguePage;
