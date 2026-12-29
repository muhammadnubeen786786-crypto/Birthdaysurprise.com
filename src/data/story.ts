/**
 * WORLD 01 — MEMORY
 * The friendship between Mubeen and Musa, told in six chapters.
 * Every factual detail comes from the supplied project or the brief:
 * Class 7 (2024), the five-node circle, the Sep–Oct 2025 reconnection,
 * the older/younger-brother bond, and the letter's own words.
 */

export interface Chapter {
  numeral: string;
  kicker: string;
  title: string;
  paragraphs: string[];
  sealed: {
    label: string;
    text: string;
    source: string;
  };
  mediaId?: string;
  mediaCaption?: string;
}

export const CHAPTERS: Chapter[] = [
  {
    numeral: 'I',
    kicker: '2024 · Class 7',
    title: 'The First Coordinates',
    paragraphs: [
      'Every universe has an origin point. Ours is a classroom in 2024 — Class 7 — and two boys who had no idea they were starting anything at all. There was no introduction worth remembering, no moment that announced itself. Just a room, a timetable, and the ordinary luck of sitting close enough to start talking.',
      'That is how most important things begin: quietly, disguised as nothing. School carried on. The bell rang. Homework got done or it did not. And somewhere in the middle of all that ordinary noise, a friendship switched on and stayed on.',
    ],
    sealed: {
      label: 'Open the first seal',
      text: 'Tum mere liye ek chhote bhai ki tarah ho.',
      source: 'From the letter, written years later',
    },
    mediaId: 'musa-01',
    mediaCaption: 'The one this whole universe is for',
  },
  {
    numeral: 'II',
    kicker: 'The first year',
    title: 'The Long Conversations',
    paragraphs: [
      'It did not take long for the talking to become the point of the day. We talked for hours — about everything, about nothing, about the smallest details of a day that nobody else would have found interesting. A message would arrive and the whole evening would rearrange itself around it.',
      'That is the part I still remember most clearly: not one specific day, but the habit of it. Two people who kept choosing the same conversation. It is a quiet kind of closeness — the kind you only notice once it is already part of you.',
    ],
    sealed: {
      label: 'Open the second seal',
      text: 'jab hum ghanton tak baat karte thay, apni chhoti se chhoti baat share karte thay',
      source: 'From the letter',
    },
    mediaId: 'musa-06',
  },
  {
    numeral: 'III',
    kicker: 'Classroom coordinates',
    title: 'Same Room, Same Days',
    paragraphs: [
      'For a while our whole world was a corridor, a classroom, and the twenty minutes between periods. Everything happened inside that small orbit: the jokes, the complaints about teachers, the plans we made and never followed through on, the way a boring day could turn funny in a single sentence.',
      'I did not know then that those were the days I would be trying to describe years later. They were not special days. That is exactly why they matter. They were ours.',
    ],
    sealed: {
      label: 'Open the third seal',
      text: 'Hamari dosti ke woh pal mere liye sirf normal memories nahi hain.',
      source: 'From the letter',
    },
    mediaId: 'musa-02',
    mediaCaption: 'Just being himself',
  },
  {
    numeral: 'IV',
    kicker: 'The pointless arguments',
    title: 'Nothing, Blown Up',
    paragraphs: [
      'We argued about things that would sound ridiculous if I wrote them down. Small things. Stupid things. The kind of thing that becomes a fight only because both people are already a little tired, a little proud, and very good at finding the exact sentence that lands.',
      'Sometimes I was the one who pushed too hard. Sometimes you were. We both said things in anger that we did not mean, and we both pretended for a while that we did. That is not a flaw in the friendship. It is just what two brothers sound like while they are still learning each other.',
    ],
    sealed: {
      label: 'Open the fourth seal',
      text: 'kabhi hamari baat kisi chhoti si baat par larai tak pohanch gayi',
      source: 'From the letter',
    },
    mediaId: 'musa-08',
  },
  {
    numeral: 'V',
    kicker: 'The silence',
    title: 'Distance, Without a Map',
    paragraphs: [
      'Then came the quiet part. A misunderstanding neither of us handled well, pride on both sides, and a silence that got longer the more we waited for the other person to break it. Weeks turned into a stretch of months I am not proud of.',
      'I want to be honest here, because this story is not worth telling if it is only the good parts. I made mistakes. I overreacted, I said things badly, and I put a weight on the friendship that it never asked for. If any of that hurt you, I am sorry — not as a formality, but because I mean it.',
    ],
    sealed: {
      label: 'Open the fifth seal',
      text: 'kabhi baat itni barh gayi ke hum ek doosre se door ho gaye',
      source: 'From the letter',
    },
    mediaId: 'film-06',
  },
  {
    numeral: 'VI',
    kicker: 'September — October 2025',
    title: 'Signal Restored',
    paragraphs: [
      'In September 2025, one of us finally reached out. By October, the signal was back. Nothing dramatic — no grand apology scene, no speech. Just two people deciding that the silence had gone on long enough, and that the friendship was worth more than the argument.',
      'It is easy to be friends when everything is easy. What I value is that we came back. That is the page of this story I would keep if I could only keep one. Whatever distance the years put between us, the door stays open — that is the whole point of a brother.',
    ],
    sealed: {
      label: 'Open the final seal',
      text: 'Mere dil mein tumhari importance kabhi kam nahi hui.',
      source: 'From the letter',
    },
    mediaId: 'musa-07',
  },
];

export const MEMORY_CLOSING = {
  title: 'That is the story so far.',
  body: 'Six chapters, one friendship, and a lot of ordinary days that turned out to be the important ones. The rest of this universe exists because of them.',
  next: 'The archive is open',
};
