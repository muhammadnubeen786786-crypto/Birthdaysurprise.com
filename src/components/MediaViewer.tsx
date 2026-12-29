import { useCallback, useEffect, useRef, useState } from 'react';
import { mediaLabel, type MediaItem } from '../data/media';

interface Props {
  items: MediaItem[];
  index: number;
  onClose: () => void;
  onIndex: (index: number) => void;
}

/** Full-screen editorial viewer for photographs and films: swipe, keyboard, captions. */
export default function MediaViewer({ items, index, onClose, onIndex }: Props) {
  const startX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);
  const item = items[index];

  const go = useCallback(
    (dir: 1 | -1) => {
      const next = (index + dir + items.length) % items.length;
      setLoaded(false);
      onIndex(next);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // A focused film uses the arrow keys to seek.
      if (e.target instanceof HTMLVideoElement) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('is-locked');
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
    };
  }, [go, onClose]);

  useEffect(() => {
    setLoaded(false);
  }, [index]);

  return (
    <div
      className="viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.caption} — ${index + 1} of ${items.length}`}
      onPointerDown={(e) => {
        // Dragging a film's own controls must not turn the page.
        if (e.target instanceof HTMLVideoElement) return;
        startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 56) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="viewer__top">
        <span className="viewer__count num">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <button ref={closeRef} type="button" className="viewer__close" onClick={onClose}>
          Close <span aria-hidden="true">✕</span>
        </button>
      </div>

      <div className="viewer__stage">
        {item.kind === 'film' ? (
          <video
            key={item.id}
            className="viewer__image viewer__film is-loaded"
            src={item.src}
            poster={item.poster}
            width={item.width}
            height={item.height}
            aria-label={item.alt}
            controls
            autoPlay
            playsInline
          />
        ) : (
          <>
            {!loaded && <div className="viewer__loading">Loading plate</div>}
            <img
              key={item.id}
              className={`viewer__image ${loaded ? 'is-loaded' : ''}`}
              src={item.src}
              alt={item.alt}
              onLoad={() => setLoaded(true)}
              draggable={false}
            />
          </>
        )}
      </div>

      <div className="viewer__bar">
        <button type="button" className="viewer__nav" onClick={() => go(-1)} aria-label="Previous">
          ←
        </button>
        <div className="viewer__caption">
          <span className="eyebrow">{mediaLabel(item)}</span>
          <p>{item.caption}</p>
        </div>
        <button type="button" className="viewer__nav" onClick={() => go(1)} aria-label="Next">
          →
        </button>
      </div>
    </div>
  );
}
