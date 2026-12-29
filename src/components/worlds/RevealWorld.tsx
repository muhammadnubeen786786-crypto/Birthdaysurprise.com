import { useEffect, useState } from 'react';
import { COMPLETE_MESSAGE, FIRST_EDITION_WISHES, WISHES } from '../../data/wishes';
import { WorldFinish, WorldShell } from '../WorldShell';
import Sparks from '../Sparks';
import InlineFilm from '../InlineFilm';
import { media, mediaLabel } from '../../data/media';
import { worldById } from '../../data/worlds';
import type { WorldId } from '../../data/types';

interface Props {
  done: boolean;
  onSealWorld: () => void;
  onExit: () => void;
  onNext: (id: WorldId) => void;
}

const FINALE_FILM = media('film-07');

export default function RevealWorld({ done, onSealWorld, onExit, onNext }: Props) {
  const world = worldById('reveal');
  const [index, setIndex] = useState(0);
  const [viewed, setViewed] = useState<Set<string>>(() => new Set([WISHES[0].id]));
  const wish = WISHES[index];
  const met = viewed.size === WISHES.length;

  useEffect(() => {
    setViewed((prev) => {
      if (prev.has(wish.id)) return prev;
      const next = new Set(prev);
      next.add(wish.id);
      return next;
    });
  }, [wish.id]);

  const go = (dir: 1 | -1) => {
    setIndex((i) => (i + dir + WISHES.length) % WISHES.length);
  };

  return (
    <WorldShell
      world={world}
      onExit={onExit}
      progressLabel={`${viewed.size} / ${WISHES.length} wishes`}
      progressValue={viewed.size / WISHES.length}
    >
      <Sparks />

      <section className="reveal-hero">
        <p className="eyebrow reveal-hero__eyebrow">World 06 · Reveal</p>
        <p className="reveal-hero__date num">28 · 01 · 2027</p>
        <h1 className="display reveal-hero__title">
          Happy birthday,
          <span>Musa</span>
        </h1>
        <p className="lede reveal-hero__lede">
          Everything in this universe was built to arrive here. Five separate wishes, one complete
          letter, and the person who made it.
        </p>
        <div className="reveal-hero__rule" aria-hidden="true" />
        <p className="reveal-hero__from">For Syed Ali Musa Naqvi</p>
      </section>

      <section className="wishes" aria-label="Birthday wishes">
        <div className="wishes__head">
          <p className="eyebrow">Separate wishes</p>
          <p className="wishes__counter num">
            {String(index + 1).padStart(2, '0')} / {String(WISHES.length).padStart(2, '0')}
          </p>
        </div>

        <div className="wishes__tabs" role="tablist" aria-label="Wishes">
          {WISHES.map((w, i) => (
            <button
              key={w.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`${i === index ? 'is-active' : ''} ${viewed.has(w.id) ? 'is-read' : ''}`}
              onClick={() => setIndex(i)}
            >
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span>{w.label}</span>
            </button>
          ))}
        </div>

        <article className="wish-plate" key={wish.id}>
          <header>
            <p className="eyebrow">{wish.kicker}</p>
            <h2 className="display wish-plate__title">{wish.title}</h2>
          </header>
          <ol className="wish-plate__lines">
            {wish.lines.map((line, i) => (
              <li key={i} style={{ animationDelay: `${0.05 + i * 0.045}s` }}>
                {line}
              </li>
            ))}
          </ol>
          <div className="wish-plate__nav">
            <button type="button" className="btn btn--ghost" onClick={() => go(-1)}>
              ← Previous
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => go(1)}>
              Next wish →
            </button>
          </div>
        </article>
      </section>

      <section className="complete-message">
        <header>
          <p className="eyebrow">{COMPLETE_MESSAGE.kicker}</p>
          <h2 className="display complete-message__title">{COMPLETE_MESSAGE.title}</h2>
        </header>
        <div className="complete-message__body">
          {COMPLETE_MESSAGE.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? 'complete-message__salutation' : undefined}>
              {p}
            </p>
          ))}
        </div>
        <div className="complete-message__sign">
          {COMPLETE_MESSAGE.signature.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      </section>

      <section className="finale-film" aria-label={FINALE_FILM.caption}>
        <div className="finale-film__copy">
          <p className="eyebrow">{mediaLabel(FINALE_FILM)} · Kept for last</p>
          <h2 className="display finale-film__title">{FINALE_FILM.caption}</h2>
          <p className="body-copy">
            Every other film is in the archive. This one belongs at the end, after the letter.
          </p>
        </div>
        <InlineFilm item={FINALE_FILM} />
      </section>

      <section className="first-edition">
        <p className="eyebrow">From the first version of this page</p>
        <ul>
          {FIRST_EDITION_WISHES.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </section>

      <section className="creator">
        <p className="creator__label">Made with care by</p>
        <p className="creator__name display">M.Mubeen</p>
        <p className="creator__meta">For Syed Ali Musa Naqvi · 28 January 2027</p>
      </section>

      <WorldFinish
        world={world}
        met={met}
        done={done}
        requirement="Read all five wishes to complete the universe"
        summary={
          met
            ? 'Every wish has been opened. This universe is complete — but the friendship keeps going.'
            : 'Open each of the five wishes to complete the finale.'
        }
        onSeal={onSealWorld}
        onReturn={onExit}
        onNext={onNext}
      />
    </WorldShell>
  );
}
