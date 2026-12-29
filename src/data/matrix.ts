/**
 * WORLD 03 — MATRIX
 * Five hidden echoes. Each one is anchored to a fact from the supplied
 * project — nothing invented, no new people, no new events.
 */

export interface Echo {
  id: string;
  code: string;
  title: string;
  whisper: string;
  text: string;
  /** relative position inside the discovery field, -1..1 */
  x: number;
  y: number;
  z: number;
  color: string;
}

export const ECHOES: Echo[] = [
  {
    id: 'origin',
    code: 'E-01',
    title: 'The Origin',
    whisper: 'Class 7 · 2024',
    text: 'Not a dramatic beginning. A classroom, a timetable, and two people who happened to start talking. Most universes begin exactly like that — quietly, with nobody taking notes.',
    x: -0.62,
    y: 0.42,
    z: 0.1,
    color: '#40D9D0',
  },
  {
    id: 'circle',
    code: 'E-02',
    title: 'The Circle',
    whisper: 'Five names',
    text: 'Mubeen, Haseeb, Ali, Musa, Aoun Ali Syed. Five names that ended up in the same orbit. Not a big circle — but the one that mattered.',
    x: 0.58,
    y: 0.5,
    z: -0.25,
    color: '#8067E8',
  },
  {
    id: 'silence',
    code: 'E-03',
    title: 'The Silence',
    whisper: 'Nobody wins',
    text: 'There were months when we did not speak. Pride is expensive, and it is always paid in something you cannot buy back. No argument is worth a brother.',
    x: -0.5,
    y: -0.46,
    z: -0.3,
    color: '#4A7BD6',
  },
  {
    id: 'return',
    code: 'E-04',
    title: 'The Return',
    whisper: 'Sept — Oct 2025',
    text: 'One message was all it took. By October the signal was back. Coming back is a decision, not a coincidence — and we made it.',
    x: 0.5,
    y: -0.42,
    z: 0.18,
    color: '#F0C978',
  },
  {
    id: 'constant',
    code: 'E-05',
    title: 'The Constant',
    whisper: 'Kabhi kam nahi hui',
    text: 'Whatever else changed — timetables, moods, distance — one thing did not. The letter says it better than I can: mere dil mein tumhari importance kabhi kam nahi hui.',
    x: 0.02,
    y: 0.03,
    z: 0.62,
    color: '#FFE3A8',
  },
];
