/**
 * WORLD 05 — MISSION
 * Four coordinates from the friendship. Each mission has one real interaction.
 */

export type MissionKind = 'tuner' | 'circle' | 'hold' | 'bond';

export interface Mission {
  id: string;
  index: number;
  code: string;
  title: string;
  objective: string;
  hint: string;
  log: string;
  kind: MissionKind;
}

export const MISSIONS: Mission[] = [
  {
    id: 'origin',
    index: 1,
    code: 'M-01',
    title: 'Origin Coordinates',
    objective: 'Tune the receiver to the year the signal began.',
    hint: 'Class 7. The year sits between the two you would guess.',
    log: 'Origin locked — Class 7, 2024. The year two strangers became a habit.',
    kind: 'tuner',
  },
  {
    id: 'circle',
    index: 2,
    code: 'M-02',
    title: 'Five-Node Circle',
    objective: 'Connect the five nodes in order to close the circle.',
    hint: 'Mubeen first. Then Haseeb, Ali, Musa, and Aoun Ali Syed.',
    log: 'Circle complete. Five names, one orbit — Mubeen, Haseeb, Ali, Musa, Aoun Ali Syed.',
    kind: 'circle',
  },
  {
    id: 'signal',
    index: 3,
    code: 'M-03',
    title: 'Lost Signal',
    objective: 'Hold the transmission until the channel reconnects.',
    hint: 'Some silences only end when somebody holds on long enough.',
    log: 'Signal restored. September into October 2025 — the months we found the way back.',
    kind: 'hold',
  },
  {
    id: 'bond',
    index: 4,
    code: 'M-04',
    title: 'Brotherhood Signal',
    objective: 'Bring the two nodes together until the bond holds.',
    hint: 'Drag one node onto the other. Distance is the only thing in the way.',
    log: 'Bond confirmed. Older brother, younger brother — not by blood, by choice.',
    kind: 'bond',
  },
];

export const CIRCLE_NODES = ['Mubeen', 'Haseeb', 'Ali', 'Musa', 'Aoun Ali Syed'];
