import {
  Division,
  KeyValuePair,
  Ranking,
  Set,
  Tenant,
} from "@/modules/data/types";
import { timesInSeconds } from "@/utils/times";

const API_BASE_URL = "https://ttleagues-api.azurewebsites.net/api";

type TenantsResponse = {
  items: Tenant[];
};

export const fetchTenants = async () => {
  const response = await fetch(`${API_BASE_URL}/tenants/search?type=1`, {
    headers: {
      Tenant: "www.ttleagues.com",
    },
    cache: "force-cache",
  });

  const data = (await response.json()) as TenantsResponse;
  return data.items;
};

type PublishedStandingsResponse = Division[];

export const fetchPublishedStandings = async (leagueHost: string) => {
  const response = await fetch(
    `${API_BASE_URL}/divisions/standings/published`,
    {
      headers: {
        Tenant: leagueHost,
      },
      next: {
        revalidate: timesInSeconds.day,
      },
    },
  );
  const data = (await response.json()) as PublishedStandingsResponse;
  return data;
};

type TeamStatsResponse = {
  id: number;
  name: string;
  results: {
    date: string;
    for: number;
    against: number;
    versus: KeyValuePair;
    home: boolean;
    potm: string;
  }[];
  players: {
    id: string;
    name: string;
    played: number;
    won: number;
    potm: number;
    average: number;
    matches: {
      id: number;
      won: number;
      played: number;
      form: number;
      date: string;
    }[];
  }[];
};

export const fetchTeamStats = async (
  leagueHost: string,
  competitionId: number,
  teamId: number,
) => {
  const url = `${API_BASE_URL}/competitions/${competitionId}/team/${teamId}/stats`;
  const response = await fetch(url, {
    headers: {
      Tenant: leagueHost,
    },
    next: {
      revalidate: timesInSeconds.day,
    },
  });
  const data = (await response.json()) as TeamStatsResponse;
  return data;
};

type PlayerStatsResponse = {
  id: string;
  team: KeyValuePair;
  results: {
    team: KeyValuePair;
    results: {
      date: string;
      /**
       * 1 = win, 2 = loss
       */
      type: number;
      opponent: KeyValuePair;
      games: Set[];
      team: KeyValuePair;
      setId: number;
      for: number;
      against: number;
      versus: KeyValuePair;
      matchId: number;
      divisionId: number;
      competitionId: number;
      /**
       * Rank gain/loss
       */
      score: number;
      rank: number;
    }[];
  }[];
  average: {
    played: number;
    won: number;
  };
  name: string;
  localRanking: Ranking;
  rankings: Ranking[];
};

export const fetchPlayerStats = async (
  leagueHost: string,
  competitionId: number,
  playerId: string,
) => {
  const url = `${API_BASE_URL}/competitions/${competitionId}/player/${playerId}/stats`;
  const response = await fetch(url, {
    headers: {
      Tenant: leagueHost,
    },
    next: {
      revalidate: timesInSeconds.day,
    },
  });
  const data = (await response.json()) as PlayerStatsResponse;
  return data;
};
