import { useCallback, useEffect, useRef, useState } from 'react';
import { WORLDS, worldById } from '../data/worlds';
import type { WorldId } from '../data/types';
import { Universe } from '../three/universe';

interface Props {
  isUnlocked: (id: WorldId) => boolean;
  onOpen: (id: WorldId) => void;
  onLocked: (id: WorldId) => void;
  onExit: () => void;
  completedCount: number;
}

export default function UniverseView({ isUnlocked, onOpen, onLocked, onExit, completedCount }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const sceneRef = useRef<Universe | null>(null);
  const [selected, setSelected] = useState<WorldId | null>(null);
  const [focusId, setFocusId] = useState<WorldId | null>(null);
  const [hintVisible, setHintVisible] = useState(true);

  const unlockedRef = useRef(isUnlocked);
  unlockedRef.current = isUnlocked;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const labels: Record<string, HTMLElement> = {};
    for (const world of WORLDS) {
      const el = labelRefs.current[world.id];
      if (el) labels[world.id] = el;
    }

    const scene = new Universe(canvas, {
      canvas,
      portals: WORLDS.map((w) => ({
        id: w.id,
        index: w.index,
        name: w.name,
        orbit: w.orbit,
        color: w.color,
      })),
      labels,
      isUnlocked: (id) => unlockedRef.current(id as WorldId),
      onSelect: (id) => {
        setSelected(id as WorldId);
        setHintVisible(false);
      },
      onLocked: (id) => onLocked(id as WorldId),
      onFocusChange: (id) => setFocusId(id as WorldId | null),
    });

    sceneRef.current = scene;
    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    sceneRef.current?.setUnlocked((id) => unlockedRef.current(id as WorldId));
  }, [isUnlocked]);

  const clearSelection = useCallback(() => {
    setSelected(null);
    sceneRef.current?.clearFocus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearSelection();
        return;
      }
      if (e.key === 'ArrowLeft') {
        sceneRef.current?.rotateStep(-1);
        setHintVisible(false);
      }
      if (e.key === 'ArrowRight') {
        sceneRef.current?.rotateStep(1);
        setHintVisible(false);
      }
      if (e.key === 'Enter' && !selected) {
        const id = sceneRef.current?.frontPortalId() as WorldId | undefined;
        if (id) {
          if (isUnlocked(id)) {
            setSelected(id);
            sceneRef.current?.focus(id);
          } else {
            onLocked(id);
          }
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [clearSelection, isUnlocked, onLocked, selected]);

  const world = selected ? worldById(selected) : null;
  const previous = selected ? WORLDS[worldById(selected).index - 2] : null;

  return (
    <div className="universe">
      <canvas ref={canvasRef} className="universe__canvas" />

      <div className="portal-labels" aria-hidden="true">
        {WORLDS.map((w) => (
          <div
            key={w.id}
            ref={(el) => {
              labelRefs.current[w.id] = el;
            }}
            className="portal-label"
            data-world={w.id}
            style={{ ['--portal-color' as string]: w.color }}
          >
            <span className="portal-label__num num">{String(w.index).padStart(2, '0')}</span>
            <span className="portal-label__name">{w.name}</span>
            <span className="portal-label__state">{isUnlocked(w.id) ? w.orbit : 'Sealed'}</span>
          </div>
        ))}
      </div>

      <header className="universe__top">
        <button type="button" className="brand" onClick={onExit}>
          <span className="brand__dot" aria-hidden="true" />
          <strong>Musa</strong> Universe
        </button>
        <p className="universe__status num">
          {String(completedCount).padStart(2, '0')} / 06 worlds
        </p>
      </header>

      <div className="universe__hint" aria-live="polite">
        {hintVisible ? (
          <p>
            <span className="universe__hint-desktop">Drag to orbit · Click a portal · ← → to turn</span>
            <span className="universe__hint-mobile">Drag to orbit · Tap a portal</span>
          </p>
        ) : (
          <p className="universe__hint-alt">
            {focusId ? worldById(focusId).name : ''} selected
          </p>
        )}
      </div>

      <nav className="portal-rail" aria-label="Worlds">
        {WORLDS.map((w) => {
          const open = isUnlocked(w.id);
          return (
            <button
              key={w.id}
              type="button"
              className={`portal-rail__item ${open ? '' : 'is-locked'} ${
                selected === w.id ? 'is-active' : ''
              }`}
              onClick={() => {
                if (!open) {
                  onLocked(w.id);
                  return;
                }
                setSelected(w.id);
                setHintVisible(false);
                sceneRef.current?.focus(w.id);
              }}
              aria-label={`World ${String(w.index).padStart(2, '0')} ${w.name}${
                open ? '' : ' — sealed'
              }`}
            >
              <span className="portal-rail__num num">{String(w.index).padStart(2, '0')}</span>
              <span className="portal-rail__name">{w.name}</span>
              <span className="portal-rail__dot" aria-hidden="true" />
            </button>
          );
        })}
      </nav>

      {world && (
        <aside className="portal-panel" aria-label={`World ${world.index}: ${world.name}`}>
          <div className="portal-panel__inner">
            <p className="eyebrow">
              World {String(world.index).padStart(2, '0')} · {world.tag}
            </p>
            <h2 className="portal-panel__title display">{world.name}</h2>
            <p className="portal-panel__blurb">{world.blurb}</p>
            <div className="portal-panel__actions">
              <button type="button" className="btn" onClick={() => onOpen(world.id)}>
                {world.enterLabel}
              </button>
              <button type="button" className="btn btn--ghost" onClick={clearSelection}>
                Back to orbit
              </button>
            </div>
            {previous && !isUnlocked(world.id) && (
              <p className="portal-panel__sealed">
                Sealed until World {String(previous.index).padStart(2, '0')} — {previous.name} is
                complete.
              </p>
            )}
          </div>
        </aside>
      )}

      <div className="progress-rail">
        <div
          className="progress-rail__fill"
          style={{ width: `${Math.max(4, (completedCount / WORLDS.length) * 100)}%` }}
        />
      </div>
    </div>
  );
}
