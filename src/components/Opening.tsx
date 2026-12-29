import { useEffect, useState } from 'react';
import { birthdayLabel, getCountdown, pad } from '../utils/countdown';

interface Props {
  onEnter: () => void;
}

export default function Opening({ onEnter }: Props) {
  const [count, setCount] = useState(() => getCountdown());

  useEffect(() => {
    const id = window.setInterval(() => setCount(getCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells = [
    { value: count.days, label: 'Days' },
    { value: count.hours, label: 'Hours' },
    { value: count.minutes, label: 'Minutes' },
    { value: count.seconds, label: 'Seconds' },
  ];

  return (
    <main className="opening">
      <div className="opening__side" aria-hidden="true">
        <span>Est. 2024 · Class 7</span>
        <span className="opening__side-rule" />
        <span>28° N · 01</span>
      </div>

      <div className="opening__frame">
        <p className="eyebrow opening__eyebrow">
          <span className="opening__tick" />
          A birthday transmission
        </p>

        <h1 className="opening__title display">
          <span className="opening__title-a">The Musa</span>
          <span className="opening__title-b">Universe</span>
        </h1>

        <div className="opening__meta">
          <span>For Syed Ali Musa Naqvi</span>
          <span className="opening__dot" aria-hidden="true" />
          <span className="num">{birthdayLabel}</span>
        </div>

        <p className="lede opening__lede">
          Six worlds, built out of one friendship. Walk through the memories, the archive, the
          silence we survived, and everything still ahead of you.
        </p>

        <div className="countdown" aria-label={count.passed ? 'The birthday has arrived' : 'Countdown to the birthday'}>
          {count.passed ? (
            <p className="countdown__arrived">
              It is the <span className="num">28th</span>. The universe is awake.
            </p>
          ) : (
            cells.map((cell) => (
              <div className="countdown__cell" key={cell.label}>
                <span className="countdown__value num">{pad(cell.value)}</span>
                <span className="countdown__label">{cell.label}</span>
              </div>
            ))
          )}
        </div>

        <div className="opening__actions">
          <button type="button" className="btn" onClick={onEnter}>
            Enter the universe
            <span aria-hidden="true" className="btn__arrow">
              →
            </span>
          </button>
        </div>

        <p className="opening__note">
          The universe is open now — the countdown is only for the day itself.
        </p>
      </div>

      <div className="opening__footer">
        <span>Made with care by M.Mubeen</span>
        <span className="opening__footer-line" aria-hidden="true" />
        <span>MMXXVII</span>
      </div>
    </main>
  );
}
