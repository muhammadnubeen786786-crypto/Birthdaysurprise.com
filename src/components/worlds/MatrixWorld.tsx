import { useEffect, useRef, useState } from 'react';
import { ECHOES, type Echo } from '../../data/matrix';
import { MatrixField } from '../../three/matrix';
import { WorldFinish, WorldShell } from '../WorldShell';
import { worldById } from '../../data/worlds';
import type { WorldId } from '../../data/types';

interface Props {
  done: boolean;
  onSealWorld: () => void;
  onExit: () => void;
  onNext: (id: WorldId) => void;
}

export default function MatrixWorld({ done, onSealWorld, onExit, onNext }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<MatrixField | null>(null);
  const [found, setFound] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<Echo | null>(null);
  const foundRef = useRef(found);
  foundRef.current = found;
  const world = worldById('matrix');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const field = new MatrixField(canvas, {
      canvas,
      echoes: ECHOES,
      found: foundRef.current,
      onPick: (id) => {
        const echo = ECHOES.find((e) => e.id === id);
        if (!echo) return;
        setActive(echo);
        setFound((prev) => {
          if (prev.has(id)) return prev;
          const next = new Set(prev);
          next.add(id);
          field.markFound(id);
          return next;
        });
      },
    });
    fieldRef.current = field;
    return () => {
      field.dispose();
      fieldRef.current = null;
    };
  }, []);

  const met = found.size === ECHOES.length;

  return (
    <WorldShell
      world={world}
      onExit={onExit}
      progressLabel={`${found.size} / ${ECHOES.length} echoes`}
      progressValue={found.size / ECHOES.length}
    >
      <section className="matrix-stage">
        <canvas ref={canvasRef} className="matrix-canvas" aria-label="Discovery field" />

        <div className="matrix-head">
          <p className="eyebrow">World 03 · Matrix</p>
          <h1 className="world-title display matrix-title">Hidden Echoes</h1>
          <p className="matrix-lede">
            Five fragments are drifting in this field. Drag to look around, then touch one to hear
            what it remembers.
          </p>
        </div>

        <div className="matrix-count-wrap">
          <p className="matrix-count num">
            {String(found.size).padStart(2, '0')}
            <span> / {String(ECHOES.length).padStart(2, '0')}</span>
          </p>
          <span className="matrix-count-label">echoes resolved</span>
        </div>

        <p className="matrix-hint">Drag to look · Tap a shard</p>
      </section>

      <section className="matrix-index">
        <p className="eyebrow">Resolved echoes</p>
        <ul>
          {ECHOES.map((echo) => {
            const isFound = found.has(echo.id);
            return (
              <li key={echo.id}>
                <button
                  type="button"
                  className={isFound ? 'is-found' : ''}
                  disabled={!isFound}
                  onClick={() => setActive(echo)}
                >
                  <span className="num">{echo.code}</span>
                  <span className="matrix-index__title">{isFound ? echo.title : 'Unresolved'}</span>
                  <span className="matrix-index__whisper">{isFound ? echo.whisper : '—'}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {active && (
        <div className="echo-card" role="dialog" aria-label={active.title}>
          <div className="echo-card__inner">
            <p className="eyebrow">
              {active.code} · {active.whisper}
            </p>
            <h2 className="display echo-card__title">{active.title}</h2>
            <p className="body-copy">{active.text}</p>
            <div className="echo-card__actions">
              <button type="button" className="btn btn--quiet" onClick={() => setActive(null)}>
                Back to the field
              </button>
            </div>
          </div>
        </div>
      )}

      <WorldFinish
        world={world}
        met={met}
        done={done}
        requirement="Find all five echoes to complete this world"
        summary={
          met
            ? 'The field is fully resolved. Seal this world to open the FUTURE.'
            : 'Each echo you find stays lit. Find all five to complete World 03.'
        }
        onSeal={onSealWorld}
        onReturn={onExit}
        onNext={onNext}
      />
    </WorldShell>
  );
}
