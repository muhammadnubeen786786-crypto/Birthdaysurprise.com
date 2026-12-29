import { useState } from 'react';
import { ARCHIVE_ROOMS, MEDIA_ASSIGNMENT, media, mediaLabel, type MediaItem } from '../../data/media';
import { useInView } from '../../hooks/useInView';
import { WorldFinish, WorldShell } from '../WorldShell';
import MediaViewer from '../MediaViewer';
import { worldById } from '../../data/worlds';
import type { WorldId } from '../../data/types';

interface Props {
  done: boolean;
  onSealWorld: () => void;
  onExit: () => void;
  onNext: (id: WorldId) => void;
}

const ITEMS = MEDIA_ASSIGNMENT.archive.map(media);
/** Enough to walk through the rooms without forcing all eighteen. */
const GOAL = 6;

interface PlateProps {
  item: MediaItem;
  className?: string;
  seen: boolean;
  onOpen: () => void;
}

function Plate({ item, className = '', seen, onOpen }: PlateProps) {
  const film = item.kind === 'film';
  const { ref, inView } = useInView<HTMLDivElement>(0.1);
  return (
    <div ref={ref} className={`plate ${className} ${inView ? 'is-in' : ''}`}>
      <button
        type="button"
        className="plate__button"
        onClick={onOpen}
        aria-label={`${film ? 'Play' : 'Open'} ${mediaLabel(item)}: ${item.caption}`}
      >
        <span className="plate__frame">
          <img
            src={item.poster ?? item.src}
            width={item.width}
            height={item.height}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            style={{ backgroundImage: `url(${item.blur})`, backgroundSize: 'cover' }}
          />
          {film ? (
            <span className="film-play" aria-hidden="true" />
          ) : (
            <span className="plate__hover" aria-hidden="true">
              View
            </span>
          )}
        </span>
      </button>
      <div className="plate__meta">
        <span className="num">{mediaLabel(item)}{seen ? ' · Seen' : ''}</span>
        <span className="plate__caption">{item.caption}</span>
      </div>
    </div>
  );
}

export default function ArchiveWorld({ done, onSealWorld, onExit, onNext }: Props) {
  const [viewed, setViewed] = useState<Set<string>>(new Set());
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const world = worldById('archive');

  const open = (index: number) => {
    setViewerIndex(index);
    setViewed((prev) => new Set(prev).add(ITEMS[index].id));
  };

  const count = Math.min(viewed.size, GOAL);
  const met = viewed.size >= GOAL;

  const plate = (id: string, className?: string) => {
    const index = ITEMS.findIndex((item) => item.id === id);
    return (
      <Plate
        key={id}
        item={ITEMS[index]}
        className={className}
        seen={viewed.has(id)}
        onOpen={() => open(index)}
      />
    );
  };

  return (
    <WorldShell
      world={world}
      onExit={onExit}
      progressLabel={`${count} / ${GOAL} opened`}
      progressValue={count / GOAL}
    >
      <section className="world-intro">
        <p className="eyebrow">World 02 · Archive</p>
        <h1 className="world-title display">Plates and Films</h1>
        <p className="lede">
          Three rooms of photographs and films. Each one appears here and nowhere else. Open any
          six to complete the archive, and stay for the rest.
        </p>
        <div className="world-intro__meta">
          <span>{ITEMS.length - ARCHIVE_ROOMS.films.length} photographs</span>
          <span className="dot" aria-hidden="true" />
          <span>{ARCHIVE_ROOMS.films.length} films with sound</span>
        </div>
      </section>

      <section aria-label="The first plates">
        <div className="archive-grid">
          {ARCHIVE_ROOMS.plates.map((id, i) => plate(id, `plate--${i + 1}`))}
        </div>
      </section>

      <section className="archive-room">
        <header className="archive-room__head">
          <h2 className="display archive-room__title">The Golden Evening</h2>
          <p className="body-copy">Ivory, flowers and gold. One evening, nine frames.</p>
        </header>
        <div className="evening-grid">
          {ARCHIVE_ROOMS.evening.map((id, i) => plate(id, i === 0 ? 'plate--wide' : ''))}
        </div>
      </section>

      <section className="archive-room">
        <header className="archive-room__head">
          <h2 className="display archive-room__title">Moving Plates</h2>
          <p className="body-copy">Six short films. Tap one to play it with sound.</p>
        </header>
        <div className="film-grid">{ARCHIVE_ROOMS.films.map((id) => plate(id, 'plate--film'))}</div>
      </section>

      <WorldFinish
        world={world}
        met={met}
        done={done}
        requirement="Open any six photographs or films to complete this world"
        summary={
          met
            ? 'The archive has been opened. Seal this world to open the MATRIX.'
            : `${GOAL - count} more to open before World 02 can be sealed.`
        }
        onSeal={onSealWorld}
        onReturn={onExit}
        onNext={onNext}
      />

      {viewerIndex !== null && (
        <MediaViewer
          items={ITEMS}
          index={viewerIndex}
          onClose={() => setViewerIndex(null)}
          onIndex={open}
        />
      )}
    </WorldShell>
  );
}
