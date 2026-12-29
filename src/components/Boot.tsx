import { useEffect, useRef, useState } from 'react';
import { MEDIA_ASSIGNMENT, media } from '../data/media';

/** Only the first world is preloaded; later photographs load as they are reached. */
const FIRST_PLATES = MEDIA_ASSIGNMENT.memory.map(media).filter((m) => m.kind !== 'film');

interface Props {
  onDone: () => void;
}

const STEPS = ['Aligning starfield', 'Calibrating portals', 'Loading memory plates', 'Universe ready'];

/** Cinematic loading transition. Real work: fonts + the first world's photographs preloaded. */
export default function Boot({ onDone }: Props) {
  const [loaded, setLoaded] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const started = useRef(Date.now());

  useEffect(() => {
    let cancelled = false;
    let count = 0;
    const total = FIRST_PLATES.length + 1;

    const bump = () => {
      count += 1;
      if (!cancelled) setLoaded(Math.min(1, count / total));
    };

    document.fonts?.ready.then(bump).catch(bump);

    FIRST_PLATES.forEach((p) => {
      const img = new Image();
      img.onload = bump;
      img.onerror = bump;
      img.src = p.src;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (loaded < 1) return;
    const elapsed = Date.now() - started.current;
    const wait = Math.max(0, 900 - elapsed);
    const t1 = window.setTimeout(() => setLeaving(true), wait);
    const t2 = window.setTimeout(onDone, wait + 700);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [loaded, onDone]);

  const stepIndex = Math.min(STEPS.length - 1, Math.floor(loaded * STEPS.length));

  return (
    <div className={`boot ${leaving ? 'is-leaving' : ''}`} role="status" aria-live="polite">
      <div className="boot__inner">
        <div className="boot__mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="boot__title">The Musa Universe</p>
        <div className="boot__track">
          <div className="boot__fill" style={{ transform: `scaleX(${Math.max(0.04, loaded)})` }} />
        </div>
        <p className="boot__step">
          <span className="num">{String(Math.round(loaded * 100)).padStart(3, '0')}</span>
          <span className="boot__step-text">{STEPS[stepIndex]}</span>
        </p>
      </div>
    </div>
  );
}
