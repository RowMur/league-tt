import { LeaguesSection } from "@/app/_components/LeaguesSection";
import { fetchTenants } from "@/modules/data/requests";
import RecentlyVisitedSection from "@/modules/recentlyVisited/RecentlyVisitedSection";

const Home = async () => {
  const tenants = await fetchTenants();
  return (
    <main>
      <h1>Local League Table Tennis</h1>
      <RecentlyVisitedSection />
      <h2>Leagues</h2>
      <LeaguesSection tenants={tenants} />
    </main>
  );
};

export default Home;
