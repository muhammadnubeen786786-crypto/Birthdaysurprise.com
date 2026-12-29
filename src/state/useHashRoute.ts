import { useCallback, useEffect, useState } from 'react';
import type { WorldId } from '../data/types';
import { WORLDS } from '../data/worlds';

export type Route =
  | { kind: 'opening' }
  | { kind: 'universe' }
  | { kind: 'world'; id: WorldId };

function parse(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '').replace(/\/$/, '');
  if (!clean) return { kind: 'opening' };
  if (clean === 'universe') return { kind: 'universe' };
  const match = /^world\/([a-z]+)$/.exec(clean);
  if (match) {
    const id = match[1] as WorldId;
    if (WORLDS.some((w) => w.id === id)) return { kind: 'world', id };
  }
  return { kind: 'opening' };
}

const toHash = (route: Route): string => {
  if (route.kind === 'opening') return '#/';
  if (route.kind === 'universe') return '#/universe';
  return `#/world/${route.id}`;
};

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() =>
    parse(typeof window === 'undefined' ? '' : window.location.hash),
  );

  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((next: Route) => {
    const hash = toHash(next);
    if (window.location.hash !== hash) window.location.hash = hash;
    else setRoute(next);
  }, []);

  return { route, navigate };
}
