import Link from "next/link";
import { notFound } from "next/navigation";

import { PlayLaterButton } from "@/components/PlayLaterButton";
import { findGameBySlug, gameCatalog } from "@/lib/data";

const statusLabel = {
  stable: "Available now",
  new: "New in catalog",
  leavingSoon: "Leaving soon"
} as const;

type GamePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return gameCatalog.map((game) => ({ slug: game.slug }));
}

export default async function GameDetailPage({ params }: GamePageProps) {
  const { slug } = await params;
  const game = findGameBySlug(slug);
  if (!game) {
    notFound();
  }

  return (
    <article className="stack">
      <section className="panel detail-hero">
        <p className="eyebrow">{game.genre}</p>
        <h1>{game.title}</h1>
        <p>{game.description}</p>
        <div className="meta-row">
          <span>⭐ {game.rating.toFixed(1)}</span>
          <span>{game.playTime}</span>
          <span>{game.difficulty}</span>
          <span>{statusLabel[game.status]}</span>
        </div>
      </section>

      <section className="detail-grid">
        <div className="panel">
          <h2>Trailer</h2>
          <div className="video-wrap">
            <iframe
              src={game.trailerUrl}
              title={`${game.title} trailer`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <h2>Tags</h2>
          <div className="tag-row">
            {game.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="panel">
          <h2>Why you will like this</h2>
          <ul className="bullet-list">
            {game.whyYouWillLikeThis.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <h2>Minimum requirements</h2>
          <ul className="bullet-list">
            {game.minRequirements.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul>

          <div className="detail-actions">
            <a
              className="button button-secondary"
              href="https://example.com/nextplay-app"
              target="_blank"
              rel="noreferrer"
            >
              Play in NextPlay App
            </a>
            <Link href="/plans" className="button button-primary">
              Get NextPlay Plus
            </Link>
            <PlayLaterButton slug={game.slug} />
            <Link href="/all-games" className="button button-ghost">
              Back to Catalog
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
