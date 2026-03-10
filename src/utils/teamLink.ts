import { kebabCase } from "@/utils/kebabCase";

type Tenant = {
  code: string;
};

type Division = {
  competition: string;
};

type Team = {
  name: string;
};

export const teamLink = (tenant: Tenant, division: Division, team: Team) => {
  return `/leagues/${tenant.code}/competitions/${kebabCase(division.competition)}/teams/${kebabCase(team.name)}`;
};
