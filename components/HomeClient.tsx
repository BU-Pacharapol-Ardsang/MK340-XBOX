"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { GameCard } from "@/components/GameCard";
import { PinGenrePanel } from "@/components/PinGenrePanel";
import { QuickChipBar } from "@/components/QuickChipBar";
import { SmartFilters } from "@/components/SmartFilters";
import { useLocalStorageArray } from "@/hooks/useLocalStorageArray";
import {
  defaultGameFilters,
  filterAndSortGames,
  getSuggestions,
  getUniqueGenres
} from "@/lib/game-utils";
import { CuratedCollections, Game } from "@/lib/types";

type HomeClientProps = {
  games: Game[];
  collections: CuratedCollections;
};

type QuizMood = "chill" | "serious" | "friends";
type QuizTime = "15-30" | "30-60" | "2h+";

export function HomeClient({ games, collections }: HomeClientProps) {
  const [filters, setFilters] = useState(defaultGameFilters);
  const [quizMood, setQuizMood] = useState<QuizMood>("chill");
  const [quizTime, setQuizTime] = useState<QuizTime>("15-30");
  const [quizGenre, setQuizGenre] = useState("any");

  const {
    items: pinnedGenres,
    ready: pinnedReady,
    toggle: togglePinGenre
  } = useLocalStorageArray("mk340:pinnedGenres");

  const {
    items: playLaterSlugs,
    ready: playLaterReady,
    toggle: togglePlayLater
  } = useLocalStorageArray("mk340:playLater");

  const genres = useMemo(() => getUniqueGenres(games), [games]);
  const suggestions = useMemo(
    () => getSuggestions(games, filters.search),
    [games, filters.search]
  );

  const filteredGames = useMemo(
    () => filterAndSortGames(games, filters, pinnedGenres),
    [games, filters, pinnedGenres]
  );

  const featuredGames = filteredGames.slice(0, 8);
  const playLaterGames = useMemo(
    () => games.filter((game) => playLaterSlugs.includes(game.slug)),
    [games, playLaterSlugs]
  );

  const quizRecommendations = useMemo(() => {
    let list = [...games];
    if (quizMood === "chill") {
      list = list.filter((game) =>
        game.tags.some((tag) => tag.toLowerCase().includes("chill"))
      );
    }
    if (quizMood === "serious") {
      list = list.filter(
        (game) =>
          game.tags.some((tag) => tag.toLowerCase().includes("story")) ||
          game.difficulty === "Hard"
      );
    }
    if (quizMood === "friends") {
      list = list.filter((game) => game.coOp || game.multiplayer);
    }

    if (quizTime === "15-30") {
      list = list.filter((game) => game.playTime === "Short");
    } else if (quizTime === "30-60") {
      list = list.filter((game) => game.playTime === "Medium");
    } else {
      list = list.filter((game) => game.playTime === "Long");
    }

    if (quizGenre !== "any") {
      list = list.filter((game) => game.genre === quizGenre);
    }

    return filterAndSortGames(
      list,
      { ...defaultGameFilters, sort: "highestRated" },
      pinnedGenres
    ).slice(0, 6);
  }, [games, pinnedGenres, quizGenre, quizMood, quizTime]);

  const collectionLookup = useMemo(
    () => Object.fromEntries(games.map((game) => [game.slug, game] as const)),
    [games]
  );

  const similarGames = useMemo(() => {
    if (featuredGames.length === 0) {
      return [];
    }
    const lead = featuredGames[0];
    return games
      .filter((game) => game.slug !== lead.slug && game.genre === lead.genre)
      .slice(0, 4);
  }, [featuredGames, games]);

  function renderCollection(title: string, slugs: string[]) {
    return (
      <article className="collection-card">
        <h3>{title}</h3>
        <ul>
          {slugs
            .map((slug) => collectionLookup[slug])
            .filter(Boolean)
            .map((game) => (
              <li key={game.slug}>
                <Link href={`/games/${game.slug}`}>{game.title}</Link>
              </li>
            ))}
        </ul>
      </article>
    );
  }

  return (
    <div className="stack">
      <section className="panel hero">
        <div>
          <p className="eyebrow">MK340 Workshop Prototype</p>
          <h1>NextPlay Game Discovery Experience</h1>
          <p>
            เว็บต้นแบบสำหรับ UX ด้าน digital content creation ของแพลตฟอร์มเกม NextPlay
            โดยเน้นการค้นหาเกม จัดการคอลเลกชัน และตัดสินใจสมัครแพ็กได้เร็วขึ้น
          </p>
          <div className="hero-actions">
            <Link href="/all-games" className="button button-primary">
              Browse All Games
            </Link>
            <Link href="/plans" className="button button-secondary">
              Plans & Benefits
            </Link>
          </div>
        </div>
        <div className="hero-meta">
          <p className="muted">
            Pinned Genres: {pinnedGenres.length > 0 ? pinnedGenres.join(", ") : "-"}
          </p>
          <p className="muted">Play Later: {playLaterSlugs.length} game(s)</p>
          <p className="muted">
            Data mode: Class prototype using mock catalog structure for NextPlay UX flow
          </p>
        </div>
      </section>

      <SmartFilters
        filters={filters}
        genres={genres}
        suggestions={suggestions}
        datalistId="home-suggest"
        onChange={setFilters}
      />

      <section className="panel">
        <h2>Quick filter chips</h2>
        <QuickChipBar
          activeChip={filters.quickChip}
          onChange={(chip) =>
            setFilters((previous) => ({ ...previous, quickChip: chip }))
          }
        />
      </section>

      <section className="panel">
        <div className="section-head">
          <h2>2) Browse All Games (Catalog)</h2>
          <Link href="/all-games" className="button button-secondary">
            Open full catalog
          </Link>
        </div>
        {featuredGames.length === 0 ? (
          <p className="muted">ไม่พบเกมที่ตรงเงื่อนไข ลองปรับฟิลเตอร์อีกครั้ง</p>
        ) : (
          <div className="game-grid">
            {featuredGames.map((game) => (
              <GameCard
                key={game.slug}
                game={game}
                isSaved={playLaterSlugs.includes(game.slug)}
                onToggleSave={togglePlayLater}
              />
            ))}
          </div>
        )}
      </section>

      <section className="panel">
        <h2>4) Collections / Curated Lists</h2>
        <div className="collection-grid">
          {renderCollection("Recently Added", collections.recentlyAdded)}
          {renderCollection("Leaving Soon", collections.leavingSoon)}
          {renderCollection("Editor Picks", collections.editorPicks)}
          {renderCollection("Co-op Weekend", collections.coOpWeekend)}
          {renderCollection(
            "คล้ายเกมที่คุณดู",
            similarGames.map((game) => game.slug)
          )}
        </div>
      </section>

      <PinGenrePanel
        genres={genres}
        selectedGenres={pinnedGenres}
        onToggleGenre={togglePinGenre}
      />

      <section className="panel">
        <h2>6) Play Later (Wishlist)</h2>
        {!playLaterReady ? (
          <p className="muted">กำลังโหลดรายการ...</p>
        ) : playLaterGames.length === 0 ? (
          <p className="muted">
            ยังไม่มีเกมใน Play Later ลองกดปุ่มเพิ่มเกมจากการ์ดเกม
          </p>
        ) : (
          <ul className="play-later-list">
            {playLaterGames.map((game) => (
              <li key={game.slug}>
                <Link href={`/games/${game.slug}`}>{game.title}</Link>
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={() => togglePlayLater(game.slug)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <h2>7) Plans & Benefits (ตัดสินใจสมัคร)</h2>
        <p>
          เทียบแพ็ก NextPlay Basic vs NextPlay Plus และใช้ sticky CTA
          เพื่อพา user ไปหน้าสมัครทันที
        </p>
        <Link href="/plans" className="button button-primary">
          Go to Plans Page
        </Link>
      </section>

      <section className="panel">
        <h2>Nice-to-have A) Quiz Recommender</h2>
        <div className="quiz-grid">
          <label className="field">
            <span>วันนี้อยากเล่น</span>
            <select
              className="input"
              value={quizMood}
              onChange={(event) => setQuizMood(event.target.value as QuizMood)}
            >
              <option value="chill">ชิล</option>
              <option value="serious">จริงจัง</option>
              <option value="friends">กับเพื่อน</option>
            </select>
          </label>
          <label className="field">
            <span>เวลาว่าง</span>
            <select
              className="input"
              value={quizTime}
              onChange={(event) => setQuizTime(event.target.value as QuizTime)}
            >
              <option value="15-30">15-30 นาที</option>
              <option value="30-60">30-60 นาที</option>
              <option value="2h+">2 ชม+</option>
            </select>
          </label>
          <label className="field">
            <span>แนวที่ชอบ</span>
            <select
              className="input"
              value={quizGenre}
              onChange={(event) => setQuizGenre(event.target.value)}
            >
              <option value="any">Any</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mini-grid">
          {quizRecommendations.map((game) => (
            <article key={game.slug} className="mini-card">
              <h3>{game.title}</h3>
              <p>{game.genre}</p>
              <div className="mini-actions">
                <Link href={`/games/${game.slug}`} className="button button-secondary">
                  Detail
                </Link>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => togglePlayLater(game.slug)}
                >
                  {playLaterSlugs.includes(game.slug) ? "Saved" : "+ Play later"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Nice-to-have C) Notification Mock</h2>
        <p className="muted">
          แจ้งเตือน Leaving soon / New in your pinned genres ผ่านอีเมล (mock UI)
        </p>
        <form className="notify-form" onSubmit={(event) => event.preventDefault()}>
          <input className="input" type="email" placeholder="your@email.com" />
          <button type="submit" className="button button-primary">
            Subscribe
          </button>
        </form>
      </section>

      {!pinnedReady && <p className="muted">กำลังโหลด personalization...</p>}
    </div>
  );
}
