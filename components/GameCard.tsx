"use client";

import Link from "next/link";
import { CSSProperties } from "react";

import { Game } from "@/lib/types";

const statusLabel = {
  stable: "Available",
  new: "New",
  leavingSoon: "Leaving Soon"
};

type GameCardProps = {
  game: Game;
  isSaved: boolean;
  onToggleSave: (slug: string) => void;
};

export function GameCard({ game, isSaved, onToggleSave }: GameCardProps) {
  return (
    <article
      className="game-card"
      style={{ "--card-accent": game.accent } as CSSProperties}
    >
      <div className="game-visual">
        <span>{game.genre}</span>
      </div>
      <div className="game-card-body">
        <div className="game-card-head">
          <h3>{game.title}</h3>
          <span
            className={`status-pill ${
              game.status === "new"
                ? "new"
                : game.status === "leavingSoon"
                  ? "leaving"
                  : "stable"
            }`}
          >
            {statusLabel[game.status]}
          </span>
        </div>

        <p>{game.description}</p>

        <div className="meta-row">
          <span>⭐ {game.rating.toFixed(1)}</span>
          <span>{game.playTime}</span>
          <span>{game.difficulty}</span>
          {game.coOp && <span>Co-op</span>}
        </div>

        <div className="tag-row">
          {game.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="card-actions">
          <Link href={`/games/${game.slug}`} className="button button-secondary">
            View Detail
          </Link>
          <button
            type="button"
            className={`button ${isSaved ? "button-ghost" : "button-primary"}`}
            onClick={() => onToggleSave(game.slug)}
          >
            {isSaved ? "Saved" : "+ Play later"}
          </button>
        </div>
      </div>
    </article>
  );
}
