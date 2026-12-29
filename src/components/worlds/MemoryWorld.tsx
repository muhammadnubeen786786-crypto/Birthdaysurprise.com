import { useMemo, useState } from 'react';
import { CHAPTERS, MEMORY_CLOSING, type Chapter } from '../../data/story';
import { media, mediaLabel } from '../../data/media';
import InlineFilm from '../InlineFilm';
import { useInView } from '../../hooks/useInView';
import { WorldFinish, WorldShell } from '../WorldShell';
import { worldById } from '../../data/worlds';
import type { WorldId } from '../../data/types';

interface Props {
  done: boolean;
  onSealWorld: () => void;
  onExit: () => void;
  onNext: (id: WorldId) => void;
}

function ChapterBlock({
  chapter,
  opened,
  onOpen,
}: {
  chapter: Chapter;
  opened: boolean;
  onOpen: () => void;
}) {
  const { ref, inView } = useInView<HTMLElement>(0.12);
  const plate = chapter.mediaId ? media(chapter.mediaId) : null;

  return (
    <article ref={ref} className={`chapter ${inView ? 'is-in' : ''} ${opened ? 'is-open' : ''}`}>
      <div className="chapter__rail">
        <span className="chapter__num">{chapter.numeral}</span>
        <span className="chapter__line" aria-hidden="true" />
        <span className="chapter__kicker">{chapter.kicker}</span>
      </div>

      <div className="chapter__main">
        <h2 className="chapter__title display">{chapter.title}</h2>

        {chapter.paragraphs.map((text, i) => (
          <p className="chapter__text" key={i}>
            {text}
          </p>
        ))}

        {plate && (
          <figure className="chapter__plate">
            {plate.kind === 'film' ? (
              <InlineFilm item={plate} />
            ) : (
              <img
                src={plate.src}
                alt={plate.alt}
                width={plate.width}
                height={plate.height}
                loading="lazy"
                decoding="async"
                style={{ backgroundImage: `url(${plate.blur})`, backgroundSize: 'cover' }}
              />
            )}
            <figcaption>
              <span className="num">{mediaLabel(plate)}</span>
              <span>{chapter.mediaCaption ?? plate.caption}</span>
            </figcaption>
          </figure>
        )}

        {!opened ? (
          <button type="button" className="seal" onClick={onOpen}>
            <span className="seal__glyph" aria-hidden="true">
              ◇
            </span>
            {chapter.sealed.label}
          </button>
        ) : (
          <blockquote className="seal__quote">
            <p className="serif-quote">“{chapter.sealed.text}”</p>
            <footer>{chapter.sealed.source}</footer>
          </blockquote>
        )}
      </div>
    </article>
  );
}

export default function MemoryWorld({ done, onSealWorld, onExit, onNext }: Props) {
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const openedCount = useMemo(
    () => CHAPTERS.filter((c) => opened[c.numeral]).length,
    [opened],
  );
  const met = openedCount === CHAPTERS.length;
  const world = worldById('memory');

  return (
    <WorldShell
      world={world}
      onExit={onExit}
      progressLabel={`${String(openedCount).padStart(2, '0')} / 06 seals`}
      progressValue={openedCount / CHAPTERS.length}
    >
      <section className="world-intro">
        <p className="eyebrow">World 01 · Memory</p>
        <h1 className="world-title display">The Story of Us</h1>
        <p className="lede">
          Six chapters, one friendship. Everything factual here comes from the letter you were
          sent — the classroom, the conversations, the arguments, the silence, and the way back.
        </p>
        <div className="world-intro__meta">
          <span>2024 — 2025</span>
          <span className="dot" aria-hidden="true" />
          <span>Open every seal to finish</span>
        </div>
      </section>

      <div className="chapters">
        {CHAPTERS.map((chapter) => (
          <ChapterBlock
            key={chapter.numeral}
            chapter={chapter}
            opened={Boolean(opened[chapter.numeral])}
            onOpen={() => setOpened((prev) => ({ ...prev, [chapter.numeral]: true }))}
          />
        ))}
      </div>

      <section className={`memory-closing ${met ? 'is-in' : ''}`}>
        <p className="eyebrow">End of the archive of words</p>
        <h2 className="display memory-closing__title">{MEMORY_CLOSING.title}</h2>
        <p className="body-copy">{MEMORY_CLOSING.body}</p>
      </section>

      <WorldFinish
        world={world}
        met={met}
        done={done}
        requirement="Open all six seals to complete this world"
        summary={
          met
            ? 'You have read the whole story. Sealing this world opens the ARCHIVE — the photographs and the films.'
            : 'Each chapter hides one line from the original letter. Open all six to complete World 01.'
        }
        onSeal={onSealWorld}
        onReturn={onExit}
        onNext={onNext}
      />
    </WorldShell>
  );
}
