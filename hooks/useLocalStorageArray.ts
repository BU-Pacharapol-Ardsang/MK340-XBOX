"use client";

import { useCallback, useState } from "react";

function parseValue(raw: string | null): string[] {
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((value): value is string => typeof value === "string");
    }
  } catch {
    return [];
  }

  return [];
}

export function useLocalStorageArray(key: string) {
  const [items, setItems] = useState<string[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }
    return parseValue(window.localStorage.getItem(key));
  });

  const updateItems = useCallback(
    (updater: (previous: string[]) => string[]) => {
      setItems((previous) => {
        const next = [...new Set(updater(previous))];
        if (typeof window !== "undefined") {
          window.localStorage.setItem(key, JSON.stringify(next));
        }
        return next;
      });
    },
    [key]
  );

  const toggle = useCallback(
    (value: string) => {
      updateItems((previous) => {
        if (previous.includes(value)) {
          return previous.filter((item) => item !== value);
        }
        return [...previous, value];
      });
    },
    [updateItems]
  );

  const replace = useCallback(
    (values: string[]) => {
      updateItems(() => values);
    },
    [updateItems]
  );

  return { items, ready: true, toggle, replace };
}
