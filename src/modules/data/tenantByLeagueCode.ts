import { fetchTenants } from "@/modules/data/requests";

export const getTenantByLeagueCode = async (leagueCode: string) => {
  const tenants = await fetchTenants();
  return tenants.find((t) => t.code === leagueCode);
};
