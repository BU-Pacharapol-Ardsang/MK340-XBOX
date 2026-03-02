"use client";

import { QuickChip } from "@/lib/game-utils";

const chips: { value: QuickChip; label: string }[] = [
  { value: "all", label: "All" },
  { value: "co-op", label: "Co-op" },
  { value: "new", label: "New" },
  { value: "story", label: "Story" },
  { value: "chill", label: "Chill" }
];

type QuickChipBarProps = {
  activeChip: QuickChip;
  onChange: (chip: QuickChip) => void;
};

export function QuickChipBar({ activeChip, onChange }: QuickChipBarProps) {
  return (
    <div className="chip-row" role="group" aria-label="Quick filter chips">
      {chips.map((chip) => (
        <button
          key={chip.value}
          type="button"
          className={`chip ${activeChip === chip.value ? "is-active" : ""}`}
          onClick={() => onChange(chip.value)}
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}
