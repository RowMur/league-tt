import { LeaguesSection } from "@/app/_components/LeaguesSection";
import { fetchTenants } from "@/modules/data/requests";

const Home = async () => {
  const tenants = await fetchTenants();
  return (
    <main>
      <h1>Local League Table Tennis</h1>
      <h2>Leagues</h2>
      <LeaguesSection tenants={tenants} />
    </main>
  );
};

export default Home;
