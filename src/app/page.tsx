import { fetchTenants } from "@/modules/data/requests";
import Link from "next/link";

const Home = async () => {
  const tenants = await fetchTenants();
  return (
    <main>
      <h1>Local League Table Tennis</h1>
      <h2>Leagues</h2>
      <ul>
        {tenants.map((tenant) => (
          <li key={tenant.league.id}>
            <Link href={`/leagues/${tenant.code}`}>{tenant.league.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default Home;
