import { useCallback, useEffect, useRef, useState } from 'react';
import Boot from './components/Boot';
import CosmosBackdrop from './components/CosmosBackdrop';
import Opening from './components/Opening';
import UniverseView from './components/UniverseView';
import MemoryWorld from './components/worlds/MemoryWorld';
import ArchiveWorld from './components/worlds/ArchiveWorld';
import MatrixWorld from './components/worlds/MatrixWorld';
import FutureWorld from './components/worlds/FutureWorld';
import MissionWorld from './components/worlds/MissionWorld';
import RevealWorld from './components/worlds/RevealWorld';
import { assertUniqueMedia } from './data/media';
import { nextWorldId, worldById } from './data/worlds';
import type { WorldId } from './data/types';
import { useProgress } from './state/useProgress';
import { useHashRoute } from './state/useHashRoute';

export default function App() {
  const { route, navigate } = useHashRoute();
  const progress = useProgress();
  const [booting, setBooting] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (import.meta.env.DEV) assertUniqueMedia();
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  const openWorld = useCallback(
    (id: WorldId) => {
      if (!progress.isUnlocked(id)) {
        showToast(`World ${String(worldById(id).index).padStart(2, '0')} is sealed. Finish the previous world first.`);
        return;
      }
      progress.markVisited(id);
      navigate({ kind: 'world', id });
    },
    [navigate, progress, showToast],
  );

  // A sealed world must never open, even from a stale hash or bookmark.
  useEffect(() => {
    if (route.kind !== 'world') return;
    if (!progress.isUnlocked(route.id)) {
      const world = worldById(route.id);
      navigate({ kind: 'universe' });
      showToast(`World ${String(world.index).padStart(2, '0')} — ${world.name} is still sealed.`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route]);

  const sealWorld = useCallback(
    (id: WorldId) => {
      progress.complete(id);
      const nextId = nextWorldId(id);
      if (nextId) {
        showToast(`World ${String(worldById(nextId).index).padStart(2, '0')} — ${worldById(nextId).name} unlocked.`);
      } else {
        showToast('The universe is complete.');
      }
    },
    [progress, showToast],
  );

  const exitToUniverse = useCallback(() => navigate({ kind: 'universe' }), [navigate]);

  const worldProps = (id: WorldId) => ({
    done: progress.completed.has(id),
    onSealWorld: () => sealWorld(id),
    onExit: exitToUniverse,
    onNext: openWorld,
  });

  return (
    <div className="universe-shell">
      {route.kind !== 'universe' && <CosmosBackdrop dim={route.kind === 'opening' ? 1 : 0.5} />}

      {route.kind === 'opening' && (
        <Opening onEnter={() => navigate({ kind: 'universe' })} />
      )}

      {route.kind === 'universe' && (
        <UniverseView
          isUnlocked={progress.isUnlocked}
          onOpen={openWorld}
          onLocked={(id) => {
            const world = worldById(id);
            showToast(
              `World ${String(world.index).padStart(2, '0')} is sealed. Complete the previous world to open it.`,
            );
          }}
          onExit={() => navigate({ kind: 'opening' })}
          completedCount={progress.completedCount}
        />
      )}

      {route.kind === 'world' && route.id === 'memory' && <MemoryWorld {...worldProps('memory')} />}
      {route.kind === 'world' && route.id === 'archive' && <ArchiveWorld {...worldProps('archive')} />}
      {route.kind === 'world' && route.id === 'matrix' && <MatrixWorld {...worldProps('matrix')} />}
      {route.kind === 'world' && route.id === 'future' && <FutureWorld {...worldProps('future')} />}
      {route.kind === 'world' && route.id === 'mission' && <MissionWorld {...worldProps('mission')} />}
      {route.kind === 'world' && route.id === 'reveal' && <RevealWorld {...worldProps('reveal')} />}

      {booting && <Boot onDone={() => setBooting(false)} />}

      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
