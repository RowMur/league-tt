export type Tenant = {
  league: {
    id: number;
    name: string;
  };
  host: string;
  name: string;
  leagueId: number;
  code: string;
};

export type Standing = {
  entrantId: number;
  teamId: number;
  fullName: string;
  name: string;
  position: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  setsFor: number;
  setsAgainst: number;
  gamesFor: number;
  gamesAgainst: number;
  gamePointsFor: number;
  gamePointsAgainst: number;
  adjustment: number;
  pointsAgainst: number;
  points: number;
  competitionId: number;
};

export type Division = {
  id: number;
  competitionId: number;
  name: string;
  competition: string;
  standings: Standing[];
};

export type KeyValuePair = {
  key: number;
  value: string;
};

export type Ranking = {
  position: number;
  score: number;
  category: string;
};

export type Set = {
  for: number;
  against: number;
};
