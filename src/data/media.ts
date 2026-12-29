/**
 * Central media inventory.
 *
 * Every photograph in the experience is declared here exactly once and is
 * assigned to exactly one world. `assertUniqueMedia()` runs in development and
 * fails loudly if a source file is ever used twice or an assignment is missing.
 *
 * Source: the supplied project archive (`archive/original-birthday-site.html`).
 * The archive embedded twelve JPEG payloads but only five were distinct files;
 * the duplicates are recorded in MEDIA-INVENTORY.md and are not used twice.
 */

export interface MediaItem {
  id: string;
  src: string;
  blur: string;
  width: number;
  height: number;
  aspect: number;
  /** original filename inside the supplied archive */
  original: string;
  alt: string;
  /** original caption from the previous project, preserved verbatim */
  caption: string;
  note?: string;
}

export const PHOTOS: MediaItem[] = [
  {
    id: 'musa-01',
    src: '/media/musa-01.jpg',
    blur: '/media/blur/musa-01.jpg',
    width: 720,
    height: 960,
    aspect: 0.75,
    original: 'embedded-jpeg-01',
    alt: 'Musa, portrait',
    caption: 'The one this whole universe is for',
    note: 'Previously used as the opening portrait of the old site.',
  },
  {
    id: 'musa-02',
    src: '/media/musa-02.jpg',
    blur: '/media/blur/musa-02.jpg',
    width: 720,
    height: 960,
    aspect: 0.75,
    original: 'embedded-jpeg-07',
    alt: 'Musa, memory one',
    caption: 'Just being himself',
  },
  {
    id: 'musa-03',
    src: '/media/musa-03.jpg',
    blur: '/media/blur/musa-03.jpg',
    width: 720,
    height: 1456,
    aspect: 0.4945,
    original: 'embedded-jpeg-08',
    alt: 'Musa, memory two',
    caption: 'Dressed to impress',
  },
  {
    id: 'musa-04',
    src: '/media/musa-04.jpg',
    blur: '/media/blur/musa-04.jpg',
    width: 702,
    height: 1290,
    aspect: 0.5442,
    original: 'embedded-jpeg-09',
    alt: 'Musa, memory three',
    caption: 'Big brother mode',
  },
  {
    id: 'musa-05',
    src: '/media/musa-05.jpg',
    blur: '/media/blur/musa-05.jpg',
    width: 720,
    height: 1456,
    aspect: 0.4945,
    original: 'embedded-jpeg-10',
    alt: 'Musa, memory four',
    caption: 'Effortlessly cool',
  },
];

/** No video files were included in the supplied archive. */
export const VIDEOS: MediaItem[] = [];

export const MEDIA_BY_ID: Record<string, MediaItem> = Object.fromEntries(
  PHOTOS.map((p) => [p.id, p]),
);

/** One photograph, one home. */
export const MEDIA_ASSIGNMENT: Record<string, string[]> = {
  memory: ['musa-01', 'musa-02'],
  archive: ['musa-03', 'musa-04', 'musa-05'],
};

export const photo = (id: string): MediaItem => {
  const item = MEDIA_BY_ID[id];
  if (!item) throw new Error(`Unknown media id: ${id}`);
  return item;
};

export function assertUniqueMedia(): void {
  const used = new Set<string>();
  const problems: string[] = [];
  for (const [world, ids] of Object.entries(MEDIA_ASSIGNMENT)) {
    for (const id of ids) {
      if (!MEDIA_BY_ID[id]) problems.push(`${world} references unknown media "${id}"`);
      if (used.has(id)) problems.push(`media "${id}" is assigned more than once`);
      used.add(id);
    }
  }
  const unassigned = PHOTOS.filter((p) => !used.has(p.id)).map((p) => p.id);
  if (unassigned.length) problems.push(`unassigned media: ${unassigned.join(', ')}`);
  if (problems.length) console.error('[media inventory]', problems);
  else console.info(`[media inventory] ${used.size} photographs, each used once.`);
}
