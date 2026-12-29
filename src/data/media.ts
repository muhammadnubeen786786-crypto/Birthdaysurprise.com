/**
 * Central media inventory.
 *
 * Every photograph and film in the experience is declared here exactly once
 * and is assigned to exactly one world. `assertUniqueMedia()` runs in development and
 * fails loudly if a source file is ever used twice or an assignment is missing.
 *
 * Sources: the original site (musa-01 to musa-05) and the media supplied later
 * (musa-06 to musa-17, film-01 to film-08). Duplicates are recorded in
 * MEDIA-INVENTORY.md and are not used twice.
 */

export interface MediaItem {
  id: string;
  kind?: 'film';
  src: string;
  /** still frame shown before a film plays */
  poster?: string;
  blur: string;
  width: number;
  height: number;
  aspect: number;
  /** original filename as supplied */
  original: string;
  alt: string;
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
  {
    id: 'musa-06',
    src: '/media/musa-06.jpg',
    blur: '/media/blur/musa-06.jpg',
    width: 1080,
    height: 1320,
    aspect: 0.8182,
    original: 'WhatsApp Image 2026-12-28 at 9.45.33 AM (1).jpeg',
    alt: 'Musa in a blue knit sweater under a tree, looking down at his phone',
    caption: 'One message, and the evening rearranged itself',
  },
  {
    id: 'musa-07',
    src: '/media/musa-07.jpg',
    blur: '/media/blur/musa-07.jpg',
    width: 1080,
    height: 1358,
    aspect: 0.7953,
    original: 'WhatsApp Image 2026-12-28 at 9.45.33 AM (2).jpeg',
    alt: 'Musa in a green hoodie against a brick wall, smiling to the side',
    caption: 'That smile, back in range',
  },
  {
    id: 'musa-08',
    src: '/media/musa-08.jpg',
    blur: '/media/blur/musa-08.jpg',
    width: 1080,
    height: 1440,
    aspect: 0.75,
    original: 'WhatsApp Image 2026-12-28 at 9.45.33 AM.jpeg',
    alt: 'Musa in a striped sweater, looking straight at the camera',
    caption: 'The look that ends an argument',
  },
  {
    id: 'musa-09',
    src: '/media/musa-09.jpg',
    blur: '/media/blur/musa-09.jpg',
    width: 1080,
    height: 1440,
    aspect: 0.75,
    original: 'WhatsApp Image 2026-12-28 at 9.45.34 AM (1).jpeg',
    alt: 'Musa in an embroidered ivory jacket, looking away from the camera',
    caption: 'Looking past the lens',
  },
  {
    id: 'musa-10',
    src: '/media/musa-10.jpg',
    blur: '/media/blur/musa-10.jpg',
    width: 1080,
    height: 1440,
    aspect: 0.75,
    original: 'WhatsApp Image 2026-12-28 at 9.45.34 AM (2).jpeg',
    alt: 'Musa standing in an embroidered ivory jacket before a gold curtain',
    caption: 'Standing tall',
  },
  {
    id: 'musa-11',
    src: '/media/musa-11.jpg',
    blur: '/media/blur/musa-11.jpg',
    width: 1080,
    height: 833,
    aspect: 1.2965,
    original: 'WhatsApp Image 2026-12-28 at 9.45.34 AM.jpeg',
    alt: 'Musa seated on a sofa in front of a gold and white backdrop',
    caption: 'Centre stage',
  },
  {
    id: 'musa-12',
    src: '/media/musa-12.jpg',
    blur: '/media/blur/musa-12.jpg',
    width: 1080,
    height: 1440,
    aspect: 0.75,
    original: 'WhatsApp Image 2026-12-28 at 9.45.35 AM (1).jpeg',
    alt: 'Musa seated sideways with one arm along the sofa',
    caption: 'Completely at ease',
  },
  {
    id: 'musa-13',
    src: '/media/musa-13.jpg',
    blur: '/media/blur/musa-13.jpg',
    width: 1080,
    height: 1440,
    aspect: 0.75,
    original: 'WhatsApp Image 2026-12-28 at 9.45.35 AM (2).jpeg',
    alt: 'Musa holding his phone, in violet light',
    caption: 'Violet light',
  },
  {
    id: 'musa-14',
    src: '/media/musa-14.jpg',
    blur: '/media/blur/musa-14.jpg',
    width: 1080,
    height: 1440,
    aspect: 0.75,
    original: 'WhatsApp Image 2026-12-28 at 9.45.35 AM.jpeg',
    alt: 'Musa holding his phone, in warm light',
    caption: 'Warm light',
  },
  {
    id: 'musa-15',
    src: '/media/musa-15.jpg',
    blur: '/media/blur/musa-15.jpg',
    width: 1080,
    height: 1440,
    aspect: 0.75,
    original: 'WhatsApp Image 2026-12-28 at 9.45.36 AM (1).jpeg',
    alt: 'Musa smiling gently, phone in hand',
    caption: 'Almost a smile',
  },
  {
    id: 'musa-16',
    src: '/media/musa-16.jpg',
    blur: '/media/blur/musa-16.jpg',
    width: 1080,
    height: 1440,
    aspect: 0.75,
    original: 'WhatsApp Image 2026-12-28 at 9.45.36 AM (2).jpeg',
    alt: 'Musa under a canopy of yellow and white flowers',
    caption: 'Under the flowers',
  },
  {
    id: 'musa-17',
    src: '/media/musa-17.jpg',
    blur: '/media/blur/musa-17.jpg',
    width: 1080,
    height: 1440,
    aspect: 0.75,
    original: 'WhatsApp Image 2026-12-28 at 9.45.36 AM.jpeg',
    alt: 'Musa standing full length between flower arrangements',
    caption: 'The full picture',
  },
];

export const FILMS: MediaItem[] = [
  {
    id: 'film-01',
    kind: 'film',
    src: '/media/video/film-01.mp4',
    poster: '/media/video/film-01.jpg',
    blur: '/media/blur/film-01.jpg',
    width: 576,
    height: 1024,
    aspect: 0.5625,
    original: '1.mp4',
    alt: 'Musa on a motorbike in a yellow printed shirt',
    caption: 'Yellow shirt, quiet street',
  },
  {
    id: 'film-02',
    kind: 'film',
    src: '/media/video/film-02.mp4',
    poster: '/media/video/film-02.jpg',
    blur: '/media/blur/film-02.jpg',
    width: 478,
    height: 850,
    aspect: 0.5624,
    original: '2.mp4',
    alt: 'Close portraits of Musa with song lyrics on screen',
    caption: 'Between the lyrics',
  },
  {
    id: 'film-03',
    kind: 'film',
    src: '/media/video/film-03.mp4',
    poster: '/media/video/film-03.jpg',
    blur: '/media/blur/film-03.jpg',
    width: 576,
    height: 1024,
    aspect: 0.5625,
    original: '3.mp4',
    alt: 'Mirror portraits of Musa, with a cartoon crown',
    caption: 'Crowned, obviously',
  },
  {
    id: 'film-04',
    kind: 'film',
    src: '/media/video/film-04.mp4',
    poster: '/media/video/film-04.jpg',
    blur: '/media/blur/film-04.jpg',
    width: 480,
    height: 848,
    aspect: 0.566,
    original: '13.mp4',
    alt: 'Mirror portraits of Musa in a white tee',
    caption: 'Mirror takes',
  },
  {
    id: 'film-05',
    kind: 'film',
    src: '/media/video/film-05.mp4',
    poster: '/media/video/film-05.jpg',
    blur: '/media/blur/film-05.jpg',
    width: 576,
    height: 1024,
    aspect: 0.5625,
    original: '20.mp4',
    alt: 'Musa facing the camera with earbuds in',
    caption: 'Earbuds in, world out',
  },
  {
    id: 'film-06',
    kind: 'film',
    src: '/media/video/film-06.mp4',
    poster: '/media/video/film-06.jpg',
    blur: '/media/blur/film-06.jpg',
    width: 576,
    height: 1024,
    aspect: 0.5625,
    original: '21.mp4',
    alt: 'Musa in a red kurta at night, looking down',
    caption: 'The quiet part',
  },
  {
    id: 'film-07',
    kind: 'film',
    src: '/media/video/film-07.mp4',
    poster: '/media/video/film-07.jpg',
    blur: '/media/blur/film-07.jpg',
    width: 576,
    height: 768,
    aspect: 0.75,
    original: '22.mp4',
    alt: 'Two friends side by side under a tree, titled Jigri Yaar',
    caption: 'Jigri yaar',
  },
  {
    id: 'film-08',
    kind: 'film',
    src: '/media/video/film-08.mp4',
    poster: '/media/video/film-08.jpg',
    blur: '/media/blur/film-08.jpg',
    width: 720,
    height: 1280,
    aspect: 0.5625,
    original: '23.mp4',
    alt: 'Musa in a striped shirt, set beside a full moon',
    caption: 'Stripes and a full moon',
  },
];

export const MEDIA_BY_ID: Record<string, MediaItem> = Object.fromEntries(
  [...PHOTOS, ...FILMS].map((p) => [p.id, p]),
);

/** The three rooms of World 02. */
export const ARCHIVE_ROOMS = {
  plates: ['musa-03', 'musa-04', 'musa-05'],
  evening: [
    'musa-11', 'musa-10', 'musa-12', 'musa-09', 'musa-16',
    'musa-13', 'musa-15', 'musa-17', 'musa-14',
  ],
  films: ['film-05', 'film-01', 'film-08', 'film-03', 'film-04', 'film-02'],
};

/** One source file, one home. */
export const MEDIA_ASSIGNMENT: Record<string, string[]> = {
  memory: ['musa-01', 'musa-06', 'musa-02', 'musa-08', 'film-06', 'musa-07'],
  archive: [...ARCHIVE_ROOMS.plates, ...ARCHIVE_ROOMS.evening, ...ARCHIVE_ROOMS.films],
  reveal: ['film-07'],
};

/** "Plate 03" or "Film 03": the same label wherever the item is named. */
export const mediaLabel = (item: MediaItem): string =>
  `${item.kind === 'film' ? 'Film' : 'Plate'} ${item.id.slice(-2)}`;

export const media = (id: string): MediaItem => {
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
  const unassigned = Object.values(MEDIA_BY_ID).filter((p) => !used.has(p.id)).map((p) => p.id);
  if (unassigned.length) problems.push(`unassigned media: ${unassigned.join(', ')}`);
  if (problems.length) console.error('[media inventory]', problems);
  else console.info(`[media inventory] ${used.size} photographs and films, each used once.`);
}
