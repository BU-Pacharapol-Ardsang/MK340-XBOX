import { Difficulty, Game, GameStatus, PlayTime } from "@/lib/types";

export type SortOption = "popular" | "recentlyAdded" | "highestRated";
export type QuickChip = "all" | "co-op" | "new" | "story" | "chill";

export type GameFilters = {
  search: string;
  genre: string;
  mode: "all" | "coOp" | "multiplayer";
  status: "all" | GameStatus;
  controllerSupport: "all" | "yes";
  difficulty: "all" | Difficulty;
  playTime: "all" | PlayTime;
  sort: SortOption;
  quickChip: QuickChip;
};

export const defaultGameFilters: GameFilters = {
  search: "",
  genre: "all",
  mode: "all",
  status: "all",
  controllerSupport: "all",
  difficulty: "all",
  playTime: "all",
  sort: "popular",
  quickChip: "all"
};

function getBaseComparator(sort: SortOption): (a: Game, b: Game) => number {
  if (sort === "recentlyAdded") {
    return (a, b) => Date.parse(b.addedAt) - Date.parse(a.addedAt);
  }
  if (sort === "highestRated") {
    return (a, b) => b.rating - a.rating;
  }
  return (a, b) => b.popularScore - a.popularScore;
}

function getPinScore(game: Game, pinnedGenres: Set<string>): number {
  const normalizedGenre = game.genre.toLowerCase();
  let score = 0;
  if (pinnedGenres.has(normalizedGenre)) {
    score += 3;
  }
  game.tags.forEach((tag) => {
    if (pinnedGenres.has(tag.toLowerCase())) {
      score += 1;
    }
  });
  return score;
}

function matchesQuickChip(game: Game, quickChip: QuickChip): boolean {
  if (quickChip === "all") {
    return true;
  }
  if (quickChip === "co-op") {
    return game.coOp;
  }
  if (quickChip === "new") {
    return game.status === "new";
  }
  return game.tags.some((tag) => tag.toLowerCase().includes(quickChip));
}

export function filterAndSortGames(
  games: Game[],
  filters: GameFilters,
  pinnedGenres: string[] = []
): Game[] {
  const searchTerm = filters.search.trim().toLowerCase();
  const filtered = games.filter((game) => {
    if (searchTerm) {
      const matchesSearch =
        game.title.toLowerCase().includes(searchTerm) ||
        game.genre.toLowerCase().includes(searchTerm) ||
        game.tags.some((tag) => tag.toLowerCase().includes(searchTerm));
      if (!matchesSearch) {
        return false;
      }
    }

    if (filters.genre !== "all" && game.genre !== filters.genre) {
      return false;
    }

    if (filters.mode === "coOp" && !game.coOp) {
      return false;
    }

    if (filters.mode === "multiplayer" && !game.multiplayer) {
      return false;
    }

    if (filters.status !== "all" && game.status !== filters.status) {
      return false;
    }

    if (filters.controllerSupport === "yes" && !game.controllerSupport) {
      return false;
    }

    if (filters.difficulty !== "all" && game.difficulty !== filters.difficulty) {
      return false;
    }

    if (filters.playTime !== "all" && game.playTime !== filters.playTime) {
      return false;
    }

    return matchesQuickChip(game, filters.quickChip);
  });

  const baseComparator = getBaseComparator(filters.sort);
  const sorted = [...filtered].sort(baseComparator);
  if (pinnedGenres.length === 0) {
    return sorted;
  }

  const normalizedPins = new Set(pinnedGenres.map((genre) => genre.toLowerCase()));
  return sorted.sort((a, b) => {
    const pinDiff = getPinScore(b, normalizedPins) - getPinScore(a, normalizedPins);
    if (pinDiff !== 0) {
      return pinDiff;
    }
    return baseComparator(a, b);
  });
}

export function getSuggestions(games: Game[], query: string): string[] {
  if (query.trim().length === 0) {
    return games.slice(0, 8).map((game) => game.title);
  }

  const normalizedQuery = query.trim().toLowerCase();
  const pool = new Set<string>();

  games.forEach((game) => {
    pool.add(game.title);
    pool.add(game.genre);
    game.tags.forEach((tag) => pool.add(tag));
  });

  return [...pool]
    .filter((entry) => entry.toLowerCase().includes(normalizedQuery))
    .slice(0, 10);
}

export function getUniqueGenres(games: Game[]): string[] {
  return [...new Set(games.map((game) => game.genre))].sort((a, b) => a.localeCompare(b));
}
