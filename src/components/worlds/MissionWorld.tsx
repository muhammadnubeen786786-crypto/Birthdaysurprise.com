import { useCallback, useState } from 'react';
import { MISSIONS } from '../../data/missions';
import { MissionBond, MissionCircle, MissionHold, MissionTuner } from '../missions/MissionInteractions';
import { WorldFinish, WorldShell } from '../WorldShell';
import { worldById } from '../../data/worlds';
import type { WorldId } from '../../data/types';

interface Props {
  done: boolean;
  onSealWorld: () => void;
  onExit: () => void;
  onNext: (id: WorldId) => void;
}

export default function MissionWorld({ done, onSealWorld, onExit, onNext }: Props) {
  const [solved, setSolved] = useState<Set<string>>(new Set());
  const [active, setActive] = useState(0);
  const world = worldById('mission');
  const mission = MISSIONS[active];
  const met = solved.size === MISSIONS.length;

  const markSolved = useCallback((id: string) => {
    setSolved((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  const interaction = () => {
    const isSolved = solved.has(mission.id);
    const onSolved = () => markSolved(mission.id);
    switch (mission.kind) {
      case 'tuner':
        return <MissionTuner solved={isSolved} onSolved={onSolved} />;
      case 'circle':
        return <MissionCircle solved={isSolved} onSolved={onSolved} />;
      case 'hold':
        return <MissionHold solved={isSolved} onSolved={onSolved} />;
      case 'bond':
        return <MissionBond solved={isSolved} onSolved={onSolved} />;
    }
  };

  return (
    <WorldShell
      world={world}
      onExit={onExit}
      progressLabel={`${solved.size} / ${MISSIONS.length} missions`}
      progressValue={solved.size / MISSIONS.length}
    >
      <section className="world-intro mission-intro">
        <p className="eyebrow">World 05 · Mission</p>
        <h1 className="world-title display">The Mission Log</h1>
        <p className="lede">
          Four coordinates from our own history. None of them are games for the sake of games —
          each one is something we actually lived through.
        </p>
      </section>

      <div className="mission">
        <nav className="mission__list" aria-label="Missions">
          {MISSIONS.map((m, i) => {
            const isSolved = solved.has(m.id);
            return (
              <button
                key={m.id}
                type="button"
                className={`mission__tab ${i === active ? 'is-active' : ''} ${isSolved ? 'is-solved' : ''}`}
                onClick={() => setActive(i)}
                aria-current={i === active}
              >
                <span className="mission__tab-code num">{m.code}</span>
                <span className="mission__tab-title">{m.title}</span>
                <span className="mission__tab-state">{isSolved ? 'Complete' : 'Open'}</span>
              </button>
            );
          })}
        </nav>

        <section className="mission__detail" key={mission.id}>
          <header>
            <p className="eyebrow">
              {mission.code} · Objective
            </p>
            <h2 className="display mission__title">{mission.title}</h2>
            <p className="mission__objective">{mission.objective}</p>
            <p className="mission__hint">{mission.hint}</p>
          </header>

          <div className="mission__stage">{interaction()}</div>

          {solved.has(mission.id) && (
            <div className="mission__log">
              <span className="eyebrow">Log entry</span>
              <p>{mission.log}</p>
            </div>
          )}
        </section>
      </div>

      <WorldFinish
        world={world}
        met={met}
        done={done}
        requirement="Complete all four missions to unlock the finale"
        summary={
          met
            ? 'Every mission is logged. Seal this world and the finale opens.'
            : 'Each mission has its own interaction. Finish all four to complete World 05.'
        }
        onSeal={onSealWorld}
        onReturn={onExit}
        onNext={onNext}
      />
    </WorldShell>
  );
}
