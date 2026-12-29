import type { WorldId } from './types';

export interface World {
  id: WorldId;
  index: number;
  name: string;
  tag: string;
  blurb: string;
  enterLabel: string;
  color: string;
  /** short line shown in the 3D portal label */
  orbit: string;
}

export const WORLDS: World[] = [
  {
    id: 'memory',
    index: 1,
    name: 'MEMORY',
    tag: 'Where it began',
    blurb: 'Class 7, 2024. Six chapters of a friendship that kept finding its way back.',
    enterLabel: 'Open the first chapter',
    color: '#F0C978',
    orbit: 'The story of us',
  },
  {
    id: 'archive',
    index: 2,
    name: 'ARCHIVE',
    tag: 'Photographs and films',
    blurb: 'Twelve photographs and six films, laid out like an editorial spread. Nothing repeated.',
    enterLabel: 'Enter the archive',
    color: '#40D9D0',
    orbit: 'Frames worth keeping',
  },
  {
    id: 'matrix',
    index: 3,
    name: 'MATRIX',
    tag: 'Hidden echoes',
    blurb: 'Five fragments drifting in the dark. Find them all and the field opens.',
    enterLabel: 'Enter the field',
    color: '#8067E8',
    orbit: 'Five hidden echoes',
  },
  {
    id: 'future',
    index: 4,
    name: 'FUTURE',
    tag: 'Letters forward',
    blurb: 'Two messages written for the road ahead — the long one, and the quiet one.',
    enterLabel: 'Read the letters',
    color: '#4A7BD6',
    orbit: 'What comes next',
  },
  {
    id: 'mission',
    index: 5,
    name: 'MISSION',
    tag: 'Four signals',
    blurb: 'Four coordinates from our own history. Complete the log to unlock the finale.',
    enterLabel: 'Begin the mission log',
    color: '#7FA8F5',
    orbit: 'Complete the log',
  },
  {
    id: 'reveal',
    index: 6,
    name: 'REVEAL',
    tag: '28 January 2027',
    blurb: 'Everything this universe was built to say, in one final room of light.',
    enterLabel: 'Open the finale',
    color: '#FFE3A8',
    orbit: 'The finale',
  },
];

export const worldById = (id: WorldId): World =>
  WORLDS.find((w) => w.id === id) ?? WORLDS[0];

export const nextWorldId = (id: WorldId): WorldId | null => {
  const i = WORLDS.findIndex((w) => w.id === id);
  return i >= 0 && i < WORLDS.length - 1 ? WORLDS[i + 1].id : null;
};
