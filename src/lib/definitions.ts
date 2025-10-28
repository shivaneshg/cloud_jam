export type Participant = {
  id: string;
  name: string;
  email: string;
  badgesCompleted: number;
  completedBadgeNames: string[];
  arcadeScore: number;
  completedGameNames: string[];
  creditsRedeemed: boolean;
  allBadgesAndGamesCompleted: boolean;
  rank: number;
  totalScore: number;
};
