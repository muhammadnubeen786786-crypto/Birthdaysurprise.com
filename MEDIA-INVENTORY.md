# MEDIA INVENTORY — THE MUSA UNIVERSE

Source of all media: the supplied previous project, preserved at
`archive/original-birthday-site.html` (12 embedded JPEG payloads, 2.9 MB).

---

## Selected photographs (5)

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
| 7 byte-identical JPEG payloads | duplicates of `musa-01`; the rule is one photograph, one placement |
| No other images | the archive contained nothing else |

No photograph was rejected for quality: the five unique files are the only originals available, and
all five are used.

---

## Videos

**None supplied.** The brief referenced a separate video ZIP, but no video file exists in this
repository or in the previous project. Consequently:

- no `<video>` element, player, thumbnail or autoplay behaviour exists in the experience;
- nothing was invented, downloaded or substituted;
- the archive world is presented as a photograph collection, not as a broken gallery.

If videos are added later, drop the files into `public/media/video/`, add them to the `VIDEOS` array
in `src/data/media.ts`, and assign each one to a single world in `MEDIA_ASSIGNMENT`.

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
| Photograph captions | previous project, preserved verbatim |

Nothing personal was invented beyond the facts above: no new names, no new places, no new events.
