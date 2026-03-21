import { kebabCase } from "@/utils/kebabCase";

type Tenant = {
  code: string;
};

export const getTenantSlug = (tenant: Tenant) => {
  return tenant.code;
};

type Division = {
  competition: string;
};

export const getCompetitionSlug = (division: Division) => {
  return kebabCase(division.competition);
};

type Team = {
  name: string;
};

export const getTeamSlug = (team: Team) => {
  return kebabCase(team.name);
};

export const teamLink = (tenant: Tenant, division: Division, team: Team) => {
  return `/leagues/${getTenantSlug(tenant)}/competitions/${getCompetitionSlug(division)}/teams/${getTeamSlug(team)}`;
};

type Player = {
  name: string;
};

export const getPlayerSlug = (player: Player) => {
  return kebabCase(player.name);
};

export const playerLink = (
  tenant: Tenant,
  division: Division,
  team: Team,
  player: Player,
) => {
  return `/leagues/${getTenantSlug(tenant)}/competitions/${getCompetitionSlug(division)}/teams/${getTeamSlug(team)}/players/${getPlayerSlug(player)}`;
};
