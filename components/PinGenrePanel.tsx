"use client";

type PinGenrePanelProps = {
  genres: string[];
  selectedGenres: string[];
  onToggleGenre: (genre: string) => void;
};

const MAX_PIN = 5;

export function PinGenrePanel({
  genres,
  selectedGenres,
  onToggleGenre
}: PinGenrePanelProps) {
  return (
    <section className="panel">
      <h2>5) Personalization: Pin Genre</h2>
      <p>
        เลือกแนวที่ชอบ 3-5 แนว ระบบจะดันเกมแนวนี้ขึ้นมาให้ก่อนโดยอัตโนมัติบนหน้า
        Home และ All Games
      </p>

      <div className="pin-grid" role="group" aria-label="Pin your favorite genres">
        {genres.map((genre) => {
          const isSelected = selectedGenres.includes(genre);
          const isLocked = !isSelected && selectedGenres.length >= MAX_PIN;

          return (
            <button
              key={genre}
              type="button"
              className={`pin-chip ${isSelected ? "is-selected" : ""}`}
              disabled={isLocked}
              onClick={() => onToggleGenre(genre)}
            >
              {isSelected ? "Pinned: " : "Pin: "}
              {genre}
            </button>
          );
        })}
      </div>

      <p className="muted">
        เลือกแล้ว {selectedGenres.length}/{MAX_PIN} แนว
      </p>
    </section>
  );
}
