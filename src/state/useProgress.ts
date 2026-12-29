import { useCallback, useEffect, useMemo, useState } from 'react';
import type { WorldId } from '../data/types';
import { WORLDS } from '../data/worlds';

const STORAGE_KEY = 'musa.universe.progress.v2';

export type WorldProgress = Partial<Record<WorldId, boolean>>;

interface Stored {
  completed: WorldId[];
  visited: WorldId[];
}

function read(): Stored {
  if (typeof window === 'undefined') return { completed: [], visited: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completed: [], visited: [] };
    const parsed = JSON.parse(raw) as Stored;
    const valid = new Set(WORLDS.map((w) => w.id));
    return {
      completed: (parsed.completed ?? []).filter((id) => valid.has(id)),
      visited: (parsed.visited ?? []).filter((id) => valid.has(id)),
    };
  } catch {
    return { completed: [], visited: [] };
  }
}

export function useProgress() {
  const [state, setState] = useState<Stored>(() => read());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage can be unavailable in private mode — progression stays in memory */
    }
  }, [state]);

  const completed = useMemo(() => new Set(state.completed), [state.completed]);

  /** World 01 is always open; each later world needs the previous one finished. */
  const isUnlocked = useCallback(
    (id: WorldId) => {
      const index = WORLDS.findIndex((w) => w.id === id);
      if (index <= 0) return true;
      return completed.has(WORLDS[index - 1].id);
    },
    [completed],
  );

  const complete = useCallback((id: WorldId) => {
    setState((prev) => {
      if (prev.completed.includes(id)) return prev;
      return { ...prev, completed: [...prev.completed, id] };
    });
  }, []);

  const markVisited = useCallback((id: WorldId) => {
    setState((prev) =>
      prev.visited.includes(id) ? prev : { ...prev, visited: [...prev.visited, id] },
    );
  }, []);

  const reset = useCallback(() => setState({ completed: [], visited: [] }), []);

  const unlockedCount = WORLDS.filter((w) => isUnlocked(w.id)).length;
  const completedCount = WORLDS.filter((w) => completed.has(w.id)).length;

  return {
    completed,
    visited: new Set(state.visited),
    isUnlocked,
    complete,
    markVisited,
    reset,
    unlockedCount,
    completedCount,
  };
}

export type ProgressApi = ReturnType<typeof useProgress>;
