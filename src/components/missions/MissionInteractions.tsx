import { useCallback, useEffect, useRef, useState } from 'react';
import { CIRCLE_NODES } from '../../data/missions';

interface SolvedProps {
  onSolved: () => void;
  solved: boolean;
}

/* ------------------------------------------------------------------ */
/* M-01 · Origin Coordinates — tune a receiver to 2024                  */
/* ------------------------------------------------------------------ */
export function MissionTuner({ onSolved, solved }: SolvedProps) {
  const [year, setYear] = useState(2018);
  const locked = solved || year === 2024;
  const distance = Math.abs(year - 2024);

  const change = (value: number) => {
    setYear(value);
    if (value === 2024) onSolved();
  };

  return (
    <div className={`tuner ${locked ? 'is-locked' : ''}`}>
      <div className="tuner__readout">
        <span className="eyebrow">Receiver frequency</span>
        <span className="tuner__year num">{year}</span>
        <span className="tuner__status">{locked ? 'Origin locked' : distance <= 1 ? 'Almost there' : 'Searching'}</span>
      </div>

      <div className="tuner__bars" aria-hidden="true">
        {Array.from({ length: 21 }).map((_, i) => {
          const d = Math.abs(i - 10);
          const near = distance === 0 ? d : Math.max(0, 10 - d * distance);
          return <span key={i} style={{ height: `${8 + near * 3.2}%` }} />;
        })}
      </div>

      <input
        type="range"
        min={2018}
        max={2030}
        step={1}
        value={year}
        onChange={(e) => change(Number(e.target.value))}
        aria-label="Target year"
        className="tuner__slider"
      />

      <div className="tuner__scale" aria-hidden="true">
        <span>2018</span>
        <span>2024</span>
        <span>2030</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* M-02 · Five-Node Circle — connect five names in order                */
/* ------------------------------------------------------------------ */
export function MissionCircle({ onSolved, solved }: SolvedProps) {
  const [progress, setProgress] = useState(solved ? CIRCLE_NODES.length : 0);
  const [error, setError] = useState<string | null>(null);
  const radius = 38;

  const handle = (name: string) => {
    if (progress >= CIRCLE_NODES.length) return;
    if (name === CIRCLE_NODES[progress]) {
      setError(null);
      const next = progress + 1;
      setProgress(next);
      if (next === CIRCLE_NODES.length) onSolved();
    } else {
      setError(`Not yet — ${CIRCLE_NODES[progress]} comes next.`);
      setProgress(0);
    }
  };

  const points = CIRCLE_NODES.map((_, i) => {
    const angle = (-90 + (360 / CIRCLE_NODES.length) * i) * (Math.PI / 180);
    return { x: 50 + Math.cos(angle) * radius, y: 50 + Math.sin(angle) * radius };
  });

  return (
    <div className="circle">
      <div className="circle__stage">
        <svg viewBox="0 0 100 100" className="circle__svg" aria-hidden="true">
          <circle cx="50" cy="50" r={radius} className="circle__guide" />
          {points.slice(0, Math.max(1, progress)).map((p, i) => {
            if (i === 0) return null;
            const prev = points[i - 1];
            return <line key={i} x1={prev.x} y1={prev.y} x2={p.x} y2={p.y} className="circle__link" />;
          })}
          {progress === CIRCLE_NODES.length && (
            <line
              x1={points[points.length - 1].x}
              y1={points[points.length - 1].y}
              x2={points[0].x}
              y2={points[0].y}
              className="circle__link"
            />
          )}
        </svg>

        {CIRCLE_NODES.map((name, i) => {
          const p = points[i];
          const done = i < progress;
          return (
            <button
              key={name}
              type="button"
              className={`circle__node ${done ? 'is-done' : ''}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              onClick={() => handle(name)}
              aria-label={`Connect ${name}`}
              aria-pressed={done}
            >
              <span className="circle__node-dot" aria-hidden="true" />
              <span className="circle__node-name">{name}</span>
            </button>
          );
        })}
      </div>

      <p className="circle__status" aria-live="polite">
        {error ?? (progress === CIRCLE_NODES.length ? 'Circle closed.' : `Next node: ${CIRCLE_NODES[progress]}`)}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* M-03 · Lost Signal — hold the transmission                          */
/* ------------------------------------------------------------------ */
export function MissionHold({ onSolved, solved }: SolvedProps) {
  const [progress, setProgress] = useState(solved ? 1 : 0);
  const frame = useRef(0);
  const start = useRef(0);
  const done = solved || progress >= 1;

  const stop = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (!done) setProgress(0);
  }, [done]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const begin = () => {
    if (done) return;
    start.current = performance.now();
    const tick = () => {
      const elapsed = performance.now() - start.current;
      const next = Math.min(1, elapsed / 1700);
      setProgress(next);
      if (next >= 1) {
        onSolved();
        return;
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  return (
    <div className={`hold ${done ? 'is-done' : ''}`}>
      <button
        type="button"
        className="hold__button"
        onPointerDown={begin}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
        aria-label="Hold to reconnect the signal"
      >
        <span className="hold__ring" style={{ ['--p' as string]: progress }} aria-hidden="true" />
        <span className="hold__label">{done ? 'Signal restored' : 'Hold to reconnect'}</span>
        <span className="hold__pct num">{Math.round(progress * 100)}%</span>
      </button>
      <p className="hold__hint">
        {done ? 'September 2025 — October 2025.' : 'Keep holding. Letting go resets the channel.'}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* M-04 · Brotherhood Signal — drag one node into the other            */
/* ------------------------------------------------------------------ */
export function MissionBond({ onSolved, solved }: SolvedProps) {
  const stage = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState({ x: 74, y: 52 });
  const [linked, setLinked] = useState(solved);
  const target = { x: 26, y: 48 };

  const move = (clientX: number, clientY: number) => {
    const el = stage.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    const clamped = { x: Math.min(92, Math.max(8, x)), y: Math.min(88, Math.max(12, y)) };
    setPos(clamped);
    const dist = Math.hypot(clamped.x - target.x, clamped.y - target.y);
    if (dist < 14) {
      setLinked(true);
      onSolved();
    }
  };

  return (
    <div className={`bond ${linked ? 'is-linked' : ''}`}>
      <div
        ref={stage}
        className="bond__stage"
        onPointerMove={(e) => {
          if (!dragging.current) return;
          move(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          dragging.current = false;
          if (!linked) setPos({ x: 74, y: 52 });
        }}
        onPointerLeave={() => {
          dragging.current = false;
          if (!linked) setPos({ x: 74, y: 52 });
        }}
      >
        <div className="bond__node bond__node--a" style={{ left: `${target.x}%`, top: `${target.y}%` }}>
          <span className="bond__initial">M</span>
          <span className="bond__name">Mubeen</span>
        </div>

        <button
          type="button"
          className="bond__node bond__node--b"
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          onPointerDown={(e) => {
            if (linked) return;
            dragging.current = true;
            try {
              e.currentTarget.setPointerCapture?.(e.pointerId);
            } catch {
              /* pointer capture is optional */
            }
            move(e.clientX, e.clientY);
          }}
          aria-label="Drag Musa toward Mubeen"
        >
          <span className="bond__initial">M</span>
          <span className="bond__name">Musa</span>
        </button>

        <svg className="bond__link" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line
            x1={target.x}
            y1={target.y}
            x2={linked ? target.x : pos.x}
            y2={linked ? target.y : pos.y}
            className="bond__line"
          />
        </svg>
      </div>

      <p className="bond__status">
        {linked ? 'Bond confirmed — older brother, younger brother.' : 'Drag Musa onto Mubeen to link the signal.'}
      </p>
    </div>
  );
}
