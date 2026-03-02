"use client";

import { SetStateAction, useMemo, useState } from "react";

import { GameCard } from "@/components/GameCard";
import { QuickChipBar } from "@/components/QuickChipBar";
import { SmartFilters } from "@/components/SmartFilters";
import { useLocalStorageArray } from "@/hooks/useLocalStorageArray";
import {
  defaultGameFilters,
  filterAndSortGames,
  getSuggestions,
  getUniqueGenres
} from "@/lib/game-utils";
import { Game } from "@/lib/types";

const PAGE_SIZE = 9;

type AllGamesClientProps = {
  games: Game[];
};

export function AllGamesClient({ games }: AllGamesClientProps) {
  const [filters, setFilters] = useState(defaultGameFilters);
  const [page, setPage] = useState(1);

  const { items: pinnedGenres } = useLocalStorageArray("mk340:pinnedGenres");
  const {
    items: playLaterSlugs,
    ready: playLaterReady,
    toggle: togglePlayLater
  } = useLocalStorageArray("mk340:playLater");

  function updateFilters(next: SetStateAction<typeof filters>) {
    setFilters(next);
    setPage(1);
  }

  const genres = useMemo(() => getUniqueGenres(games), [games]);
  const suggestions = useMemo(
    () => getSuggestions(games, filters.search),
    [games, filters.search]
  );
  const filteredGames = useMemo(
    () => filterAndSortGames(games, filters, pinnedGenres),
    [games, filters, pinnedGenres]
  );

  const totalPages = Math.max(1, Math.ceil(filteredGames.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleGames = filteredGames.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  return (
    <div className="stack">
      <section className="panel">
        <h1>All Games Catalog</h1>
        <p className="muted">
          Grid + pagination พร้อม search, smart filters, sort และ quick chips
        </p>
        {pinnedGenres.length > 0 && (
          <p className="muted">Personalized by pinned genres: {pinnedGenres.join(", ")}</p>
        )}
      </section>

      <SmartFilters
        filters={filters}
        genres={genres}
        suggestions={suggestions}
        datalistId="catalog-suggest"
        onChange={updateFilters}
      />

      <section className="panel">
        <h2>Quick filter chips</h2>
        <QuickChipBar
          activeChip={filters.quickChip}
          onChange={(chip) =>
            updateFilters((previous) => ({ ...previous, quickChip: chip }))
          }
        />
      </section>

      <section className="panel">
        <div className="section-head">
          <h2>Catalog Results</h2>
          <p className="muted">
            {filteredGames.length} game(s) found | Page {safePage}/{totalPages}
          </p>
        </div>

        {visibleGames.length === 0 ? (
          <p className="muted">ไม่พบเกมที่ตรงเงื่อนไข ลองปรับฟิลเตอร์</p>
        ) : (
          <div className="game-grid">
            {visibleGames.map((game) => (
              <GameCard
                key={game.slug}
                game={game}
                isSaved={playLaterSlugs.includes(game.slug)}
                onToggleSave={togglePlayLater}
              />
            ))}
          </div>
        )}

        <div className="pagination">
          <button
            type="button"
            className="button button-secondary"
            disabled={safePage <= 1}
            onClick={() => setPage((previous) => Math.max(1, previous - 1))}
          >
            Previous
          </button>
          <span>
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            className="button button-secondary"
            disabled={safePage >= totalPages}
            onClick={() =>
              setPage((previous) => Math.min(totalPages, previous + 1))
            }
          >
            Next
          </button>
        </div>

        {!playLaterReady && <p className="muted">กำลังโหลด Play Later...</p>}
      </section>
    </div>
  );
}
