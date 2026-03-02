"use client";

import { useLocalStorageArray } from "@/hooks/useLocalStorageArray";

type PlayLaterButtonProps = {
  slug: string;
};

export function PlayLaterButton({ slug }: PlayLaterButtonProps) {
  const { items, ready, toggle } = useLocalStorageArray("mk340:playLater");
  const saved = items.includes(slug);

  return (
    <button
      type="button"
      className={`button ${saved ? "button-ghost" : "button-primary"}`}
      onClick={() => toggle(slug)}
      disabled={!ready}
    >
      {saved ? "Saved to Play Later" : "+ Play later"}
    </button>
  );
}
