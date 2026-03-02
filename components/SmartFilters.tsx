"use client";

import { GameFilters } from "@/lib/game-utils";

type SmartFiltersProps = {
  filters: GameFilters;
  genres: string[];
  suggestions: string[];
  onChange: (next: GameFilters) => void;
  datalistId: string;
};

export function SmartFilters({
  filters,
  genres,
  suggestions,
  onChange,
  datalistId
}: SmartFiltersProps) {
  function updateField<K extends keyof GameFilters>(key: K, value: GameFilters[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <section className="panel">
      <h2>1) Search + Smart Filters</h2>
      <div className="filters-grid">
        <label className="field">
          <span>Search</span>
          <input
            className="input"
            type="text"
            list={datalistId}
            value={filters.search}
            placeholder="ชื่อเกม / แนว / แท็ก"
            onChange={(event) => updateField("search", event.target.value)}
          />
          <datalist id={datalistId}>
            {suggestions.map((suggestion) => (
              <option key={suggestion} value={suggestion} />
            ))}
          </datalist>
        </label>

        <label className="field">
          <span>Genre</span>
          <select
            className="input"
            value={filters.genre}
            onChange={(event) => updateField("genre", event.target.value)}
          >
            <option value="all">All</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Co-op / Multiplayer</span>
          <select
            className="input"
            value={filters.mode}
            onChange={(event) =>
              updateField("mode", event.target.value as GameFilters["mode"])
            }
          >
            <option value="all">All</option>
            <option value="coOp">Co-op only</option>
            <option value="multiplayer">Multiplayer only</option>
          </select>
        </label>

        <label className="field">
          <span>New / Leaving Soon</span>
          <select
            className="input"
            value={filters.status}
            onChange={(event) =>
              updateField("status", event.target.value as GameFilters["status"])
            }
          >
            <option value="all">All</option>
            <option value="new">New</option>
            <option value="leavingSoon">Leaving soon</option>
          </select>
        </label>

        <label className="field">
          <span>Controller Support</span>
          <select
            className="input"
            value={filters.controllerSupport}
            onChange={(event) =>
              updateField(
                "controllerSupport",
                event.target.value as GameFilters["controllerSupport"]
              )
            }
          >
            <option value="all">All</option>
            <option value="yes">Yes</option>
          </select>
        </label>

        <label className="field">
          <span>Difficulty</span>
          <select
            className="input"
            value={filters.difficulty}
            onChange={(event) =>
              updateField(
                "difficulty",
                event.target.value as GameFilters["difficulty"]
              )
            }
          >
            <option value="all">All</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </label>

        <label className="field">
          <span>เวลาที่ใช้เล่น</span>
          <select
            className="input"
            value={filters.playTime}
            onChange={(event) =>
              updateField("playTime", event.target.value as GameFilters["playTime"])
            }
          >
            <option value="all">All</option>
            <option value="Short">Short</option>
            <option value="Medium">Medium</option>
            <option value="Long">Long</option>
          </select>
        </label>

        <label className="field">
          <span>Sort</span>
          <select
            className="input"
            value={filters.sort}
            onChange={(event) =>
              updateField("sort", event.target.value as GameFilters["sort"])
            }
          >
            <option value="popular">Popular</option>
            <option value="recentlyAdded">Recently Added</option>
            <option value="highestRated">Highest Rated</option>
          </select>
        </label>
      </div>
      <p className="muted">UX win: คนไม่หลงกับเกมเยอะ ๆ เพราะค้นหาและกรองได้เร็วขึ้น</p>
    </section>
  );
}
