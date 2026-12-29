import { useMemo, useState } from 'react';
import { MEDIA_ASSIGNMENT, photo, type MediaItem } from '../../data/media';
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

function Plate({ item, index, onOpen }: { item: MediaItem; index: number; onOpen: () => void }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.1);
  return (
    <div ref={ref} className={`plate plate--${index + 1} ${inView ? 'is-in' : ''}`}>
      <button
        type="button"
        className="plate__button"
        onClick={onOpen}
        aria-label={`Open plate ${index + 1}: ${item.caption}`}
      >
        <span className="plate__frame">
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            style={{ backgroundImage: `url(${item.blur})`, backgroundSize: 'cover' }}
          />
          <span className="plate__hover" aria-hidden="true">
            View
          </span>
        </span>
      </button>
      <div className="plate__meta">
        <span className="num">Plate {String(index + 1).padStart(2, '0')}</span>
        <span className="plate__caption">{item.caption}</span>
      </div>
    </div>
  );
}

export default function ArchiveWorld({ done, onSealWorld, onExit, onNext }: Props) {
  const items = useMemo(() => MEDIA_ASSIGNMENT.archive.map(photo), []);
  const [viewed, setViewed] = useState<Set<string>>(new Set());
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const world = worldById('archive');

  const open = (index: number) => {
    setViewerIndex(index);
    setViewed((prev) => new Set(prev).add(items[index].id));
  };

  const met = viewed.size === items.length;

  return (
    <WorldShell
      world={world}
      onExit={onExit}
      progressLabel={`${viewed.size} / ${items.length} plates`}
      progressValue={viewed.size / items.length}
    >
      <section className="world-intro">
        <p className="eyebrow">World 02 · Archive</p>
        <h1 className="world-title display">The Plates</h1>
        <p className="lede">
          Every frame in this archive appears exactly once, in this world only. Open each plate to
          complete the collection.
        </p>
        <div className="world-intro__meta">
          <span>{items.length} photographs</span>
          <span className="dot" aria-hidden="true" />
          <span>No repeats, anywhere in the universe</span>
        </div>
      </section>

      <div className="archive-grid">
        {items.map((item, i) => (
          <Plate key={item.id} item={item} index={i} onOpen={() => open(i)} />
        ))}
      </div>

      <section className="archive-note">
        <p className="eyebrow">Note</p>
        <p className="body-copy">
          These are the frames that survived from the first version of this page. The archive was
          deliberately kept small: a photograph is worth more when it appears once.
        </p>
      </section>

      <WorldFinish
        world={world}
        met={met}
        done={done}
        requirement="Open every plate to complete this world"
        summary={
          met
            ? 'The whole archive has been seen. Seal this world to open the MATRIX.'
            : 'Open each photograph in the full-screen viewer to complete World 02.'
        }
        onSeal={onSealWorld}
        onReturn={onExit}
        onNext={onNext}
      />

      {viewerIndex !== null && (
        <MediaViewer
          items={items}
          index={viewerIndex}
          onClose={() => setViewerIndex(null)}
          onIndex={(i) => {
            setViewerIndex(i);
            setViewed((prev) => new Set(prev).add(items[i].id));
          }}
        />
      )}
    </WorldShell>
  );
}
