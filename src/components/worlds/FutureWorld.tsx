import { useEffect, useState } from 'react';
import { FUTURE_LETTERS } from '../../data/future';
import { WorldFinish, WorldShell } from '../WorldShell';
import { worldById } from '../../data/worlds';
import type { WorldId } from '../../data/types';

interface Props {
  done: boolean;
  onSealWorld: () => void;
  onExit: () => void;
  onNext: (id: WorldId) => void;
}

export default function FutureWorld({ done, onSealWorld, onExit, onNext }: Props) {
  const [read, setRead] = useState<Set<string>>(new Set());
  const [index, setIndex] = useState(0);
  const world = worldById('future');
  const letter = FUTURE_LETTERS[index];
  const met = read.size === FUTURE_LETTERS.length;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [index]);

  return (
    <WorldShell
      world={world}
      onExit={onExit}
      progressLabel={`Act ${index + 1} of ${FUTURE_LETTERS.length}`}
      progressValue={read.size / FUTURE_LETTERS.length}
    >
      <section className="world-intro future-intro">
        <p className="eyebrow">World 04 · Future</p>
        <h1 className="world-title display">Letters Forward</h1>
        <p className="lede">
          Two messages written for the road ahead. Read them in order — they were not written to be
          skimmed.
        </p>
      </section>

      <nav className="future-acts" aria-label="Letters">
        {FUTURE_LETTERS.map((l, i) => (
          <button
            key={l.id}
            type="button"
            className={`${i === index ? 'is-active' : ''} ${read.has(l.id) ? 'is-read' : ''}`}
            onClick={() => setIndex(i)}
          >
            <span className="num">{l.act}</span>
            <span>{l.title}</span>
          </button>
        ))}
      </nav>

      <article key={letter.id} className="future-letter">
        <header>
          <p className="eyebrow">
            {letter.act} · {letter.subtitle}
          </p>
          <h2 className="display future-letter__title">{letter.title}</h2>
        </header>

        <div className="future-letter__body">
          {letter.paragraphs.map((p, i) => (
            <p
              key={i}
              className="future-letter__p"
              style={{ animationDelay: `${0.12 + i * 0.09}s` }}
            >
              {p}
            </p>
          ))}
        </div>

        <div className="future-letter__actions">
          {!read.has(letter.id) && (
            <button
              type="button"
              className="btn"
              onClick={() => setRead((prev) => new Set(prev).add(letter.id))}
            >
              I have read this
            </button>
          )}
          {read.has(letter.id) && index < FUTURE_LETTERS.length - 1 && (
            <button type="button" className="btn" onClick={() => setIndex(index + 1)}>
              Continue to {FUTURE_LETTERS[index + 1].act}
            </button>
          )}
          {read.has(letter.id) && index === FUTURE_LETTERS.length - 1 && (
            <p className="future-letter__done">Both letters are read.</p>
          )}
        </div>
      </article>

      <WorldFinish
        world={world}
        met={met}
        done={done}
        requirement="Read both letters to complete this world"
        summary={
          met
            ? 'Both letters are marked as read. Seal this world to open the MISSION log.'
            : 'Read both acts and confirm each one to complete World 04.'
        }
        onSeal={onSealWorld}
        onReturn={onExit}
        onNext={onNext}
      />
    </WorldShell>
  );
}
