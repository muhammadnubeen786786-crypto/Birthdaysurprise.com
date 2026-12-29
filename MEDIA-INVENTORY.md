# MEDIA INVENTORY — THE MUSA UNIVERSE

Two deliveries: the previous project, preserved at `archive/original-birthday-site.html`
(12 embedded JPEG payloads), and a later set of 13 photographs and 8 films.

---

## First delivery: photographs (5)

| ID | File | Original payload | Dimensions | Used in | Caption |
|----|------|------------------|-----------|---------|---------|
| musa-01 | `public/media/musa-01.jpg` | embedded-jpeg-01 | 720 × 960 (3:4) | World 01 — Memory, chapter I | The one this whole universe is for |
| musa-02 | `public/media/musa-02.jpg` | embedded-jpeg-07 | 720 × 960 (3:4) | World 01 — Memory, chapter III | Just being himself |
| musa-03 | `public/media/musa-03.jpg` | embedded-jpeg-08 | 720 × 1456 | World 02 — Archive, plate 01 | Dressed to impress |
| musa-04 | `public/media/musa-04.jpg` | embedded-jpeg-09 | 702 × 1290 | World 02 — Archive, plate 02 | Big brother mode |
| musa-05 | `public/media/musa-05.jpg` | embedded-jpeg-10 | 720 × 1456 | World 02 — Archive, plate 03 | Effortlessly cool |

Captions are the original captions from the previous site, preserved verbatim.
`musa-01` was the opening portrait of the old page.

Every file is stored once, resized to a maximum width of 1200 px, stripped of metadata, and paired
with a 22 px blur placeholder in `public/media/blur/`.

**Unique-use verification:** `src/data/media.ts` → `MEDIA_ASSIGNMENT`, checked on every dev boot by
`assertUniqueMedia()`. It fails loudly if any photograph is assigned twice or left unassigned.

---

## Second delivery: photographs (12 used of 13)

| ID | File | Supplied as | Dimensions | Used in | Caption |
|----|------|-------------|-----------|---------|---------|
| musa-06 | `public/media/musa-06.jpg` | WhatsApp Image 2026-12-28 at 9.45.33 AM (1).jpeg | 1080 × 1320 | World 01, chapter II | One message, and the evening rearranged itself |
| musa-07 | `public/media/musa-07.jpg` | WhatsApp Image 2026-12-28 at 9.45.33 AM (2).jpeg | 1080 × 1358 | World 01, chapter VI | That smile, back in range |
| musa-08 | `public/media/musa-08.jpg` | WhatsApp Image 2026-12-28 at 9.45.33 AM.jpeg | 1080 × 1440 | World 01, chapter IV | The look that ends an argument |
| musa-09 | `public/media/musa-09.jpg` | WhatsApp Image 2026-12-28 at 9.45.34 AM (1).jpeg | 1080 × 1440 | World 02, The Golden Evening | Looking past the lens |
| musa-10 | `public/media/musa-10.jpg` | WhatsApp Image 2026-12-28 at 9.45.34 AM (2).jpeg | 1080 × 1440 | World 02, The Golden Evening | Standing tall |
| musa-11 | `public/media/musa-11.jpg` | WhatsApp Image 2026-12-28 at 9.45.34 AM.jpeg | 1080 × 833 | World 02, The Golden Evening | Centre stage |
| musa-12 | `public/media/musa-12.jpg` | WhatsApp Image 2026-12-28 at 9.45.35 AM (1).jpeg | 1080 × 1440 | World 02, The Golden Evening | Completely at ease |
| musa-13 | `public/media/musa-13.jpg` | WhatsApp Image 2026-12-28 at 9.45.35 AM (2).jpeg | 1080 × 1440 | World 02, The Golden Evening | Violet light |
| musa-14 | `public/media/musa-14.jpg` | WhatsApp Image 2026-12-28 at 9.45.35 AM.jpeg | 1080 × 1440 | World 02, The Golden Evening | Warm light |
| musa-15 | `public/media/musa-15.jpg` | WhatsApp Image 2026-12-28 at 9.45.36 AM (1).jpeg | 1080 × 1440 | World 02, The Golden Evening | Almost a smile |
| musa-16 | `public/media/musa-16.jpg` | WhatsApp Image 2026-12-28 at 9.45.36 AM (2).jpeg | 1080 × 1440 | World 02, The Golden Evening | Under the flowers |
| musa-17 | `public/media/musa-17.jpg` | WhatsApp Image 2026-12-28 at 9.45.36 AM.jpeg | 1080 × 1440 | World 02, The Golden Evening | The full picture |

These files are stored exactly as supplied. Captions were written for this build.

---

## Second delivery: films (8)

| ID | File | Supplied as | Dimensions | Used in | Caption |
|----|------|-------------|-----------|---------|---------|
| film-01 | `public/media/video/film-01.mp4` | 1.mp4 | 576 × 1024 | World 02, Moving Plates | Yellow shirt, quiet street |
| film-02 | `public/media/video/film-02.mp4` | 2.mp4 | 478 × 850 | World 02, Moving Plates | Between the lyrics |
| film-03 | `public/media/video/film-03.mp4` | 3.mp4 | 576 × 1024 | World 02, Moving Plates | Crowned, obviously |
| film-04 | `public/media/video/film-04.mp4` | 13.mp4 | 480 × 848 | World 02, Moving Plates | Mirror takes |
| film-05 | `public/media/video/film-05.mp4` | 20.mp4 | 576 × 1024 | World 02, Moving Plates | Earbuds in, world out |
| film-06 | `public/media/video/film-06.mp4` | 21.mp4 | 576 × 1024 | World 01, chapter V | The quiet part |
| film-07 | `public/media/video/film-07.mp4` | 22.mp4 | 576 × 768 | World 06, after the letter | Jigri yaar |
| film-08 | `public/media/video/film-08.mp4` | 23.mp4 | 720 × 1280 | World 02, Moving Plates | Stripes and a full moon |

The picture is untouched. Only the sound level was adjusted, because the films ranged from very loud
to nearly silent, and the files were arranged to start playing sooner on the web.

---

## Duplicate detection report

The archive embedded twelve payloads, but seven were byte-identical copies of the same file.

| Payload index | SHA-256 (first 12) | Verdict |
|---------------|--------------------|---------|
| 01 | `3b0b7cc59609` | unique — kept as `musa-01` |
| 02 | `3b0b7cc59609` | duplicate — ignored |
| 03 | `3b0b7cc59609` | duplicate — ignored |
| 04 | `3b0b7cc59609` | duplicate — ignored |
| 05 | `3b0b7cc59609` | duplicate — ignored |
| 06 | `3b0b7cc59609` | duplicate — ignored |
| 07 | `b22dfbd8d4aa` | unique — kept as `musa-02` |
| 08 | `906d6a1420e0` | unique — kept as `musa-03` |
| 09 | `2a435ae3fda0` | unique — kept as `musa-04` |
| 10 | `33b5a8b9cd8c` | unique — kept as `musa-05` |
| 11 | `3b0b7cc59609` | duplicate — ignored |
| 12 | `3b0b7cc59609` | duplicate — ignored |

Pixel-level hashes were used in addition to byte hashes, so no near-identical file was counted twice.
No image was copied under a second filename to create artificial variety.

---

## Ignored media

| Item | Reason |
|------|--------|
| `2.jpeg` (second delivery) | a wider copy of the photograph already used as `musa-04` |
| 7 byte-identical JPEG payloads | duplicates of `musa-01`; the rule is one photograph, one placement |

No photograph was rejected for quality.

---

## Personal content provenance

| Content | Source |
|---------|--------|
| The letter (5 Roman Urdu paragraphs + signature) | previous project, preserved; quoted line by line in World 01 |
| Short wishes (6) | previous project, preserved verbatim in World 06 |
| First meeting: Class 7, 2024 | brief |
| Five names: Mubeen, Haseeb, Ali, Musa, Aoun Ali Syed | brief |
| Reconnection: September–October 2025 | brief |
| Older/younger-brother relationship | brief and the letter |
| Future message I | supplied verbatim in the brief, reproduced exactly |
| Future message II ("The Quiet One") | written for this build — the previous project contained no second message |
| Five full-length wishes | written for this build — the previous project only had one-line wishes |
| Complete birthday message | written for this build from the supplied facts; it does not replace or summarise the originals |
| Captions, musa-01 to musa-05 | previous project, preserved verbatim |
| Captions, all later media | written for this build from what is visible in each item |

Nothing personal was invented beyond the facts above: no new names, no new places, no new events.
