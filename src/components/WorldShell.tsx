import type { ReactNode } from 'react';
import { nextWorldId, worldById, type World } from '../data/worlds';
import type { WorldId } from '../data/types';

interface ShellProps {
  world: World;
  onExit: () => void;
  progressLabel: string;
  progressValue: number;
  children: ReactNode;
}

export function WorldShell({ world, onExit, progressLabel, progressValue, children }: ShellProps) {
  return (
    <div className={`world world--${world.id}`} style={{ ['--world-color' as string]: world.color }}>
      <header className="world__bar">
        <button type="button" className="world__back" onClick={onExit}>
          <span aria-hidden="true">←</span>
          <span>Universe</span>
        </button>
        <p className="world__id">
          <span className="num">{String(world.index).padStart(2, '0')}</span>
          <span className="world__id-name">{world.name}</span>
        </p>
        <p className="world__progress num">{progressLabel}</p>
      </header>
      <div className="world__rail">
        <span style={{ width: `${Math.min(100, Math.max(2, progressValue * 100))}%` }} />
      </div>
      <main className="world__body">{children}</main>
    </div>
  );
}

interface FinishProps {
  world: World;
  met: boolean;
  done: boolean;
  requirement: string;
  summary: string;
  onSeal: () => void;
  onReturn: () => void;
  onNext: (id: WorldId) => void;
}

/** Shared completion / unlocking block for every world. */
export function WorldFinish({
  world,
  met,
  done,
  requirement,
  summary,
  onSeal,
  onReturn,
  onNext,
}: FinishProps) {
  const nextId = nextWorldId(world.id);
  const next = nextId ? worldById(nextId) : null;

  return (
    <section className={`finish ${done ? 'is-done' : ''}`} aria-live="polite">
      <div className="finish__inner">
        <p className="eyebrow">{done ? 'World complete' : 'Completion'}</p>
        <h2 className="finish__title display">
          {done ? (
            <>
              {String(world.index).padStart(2, '0')} — {world.name} is sealed
            </>
          ) : met ? (
            'Everything here has been seen'
          ) : (
            requirement
          )}
        </h2>
        <p className="finish__summary">{summary}</p>

        {done && next && (
          <p className="finish__unlock">
            World {String(next.index).padStart(2, '0')} — {next.name} is now unlocked.
          </p>
        )}

        <div className="finish__actions">
          {!done && (
            <button type="button" className="btn" disabled={!met} onClick={onSeal}>
              Seal World {String(world.index).padStart(2, '0')}
            </button>
          )}
          {done && next && (
            <button type="button" className="btn" onClick={() => onNext(next.id)}>
              Enter {next.name}
            </button>
          )}
          <button type="button" className="btn btn--quiet" onClick={onReturn}>
            Return to the universe
          </button>
        </div>
      </div>
    </section>
  );
}
