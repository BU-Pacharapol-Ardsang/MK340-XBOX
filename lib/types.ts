export type PlayTime = "Short" | "Medium" | "Long";
export type Difficulty = "Easy" | "Medium" | "Hard";
export type GameStatus = "new" | "leavingSoon" | "stable";

export type Game = {
  slug: string;
  title: string;
  genre: string;
  description: string;
  trailerUrl: string;
  tags: string[];
  whyYouWillLikeThis: string[];
  minRequirements: string[];
  playTime: PlayTime;
  difficulty: Difficulty;
  coOp: boolean;
  multiplayer: boolean;
  controllerSupport: boolean;
  status: GameStatus;
  rating: number;
  popularScore: number;
  addedAt: string;
  accent: string;
};

export type CuratedCollections = {
  recentlyAdded: string[];
  leavingSoon: string[];
  editorPicks: string[];
  coOpWeekend: string[];
};
