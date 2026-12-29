/**
 * WORLD 04 — FUTURE
 * Message I is the original message supplied for this project, reproduced
 * exactly, word for word, in its original two paragraphs.
 * Message II is an original companion letter written for this build in the
 * same voice (the previous project contained no second future message).
 */

export interface FutureLetter {
  id: string;
  act: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  source: 'original' | 'companion';
}

export const FUTURE_LETTERS: FutureLetter[] = [
  {
    id: 'letter-one',
    act: 'Act I',
    title: 'A Bright and Successful Future',
    subtitle: 'The original message',
    source: 'original',
    paragraphs: [
      'Musa, I genuinely wish you a bright and successful future. May Allah bless you with happiness, good health and endless opportunities. May all your hard work pay off, your dreams come true and every new chapter of your life bring something better. I hope you achieve everything you have in mind and always keep moving forward with confidence.',
      "It's funny how a normal friendship turns into something you genuinely value. From our first meetings to all the random talks, jokes, teasing and little arguments, we've shared some really good moments. Sometimes you annoy me, sometimes we laugh over the most pointless things, but that's what makes our bond different. I hope life treats you well, Musa, and gives us plenty more moments to laugh about whenever we get together.",
    ],
  },
  {
    id: 'letter-two',
    act: 'Act II',
    title: 'The Quiet One',
    subtitle: 'For the years nobody is watching',
    source: 'companion',
    paragraphs: [
      'Musa, this one is shorter, because not everything needs a speech.',
      'There will be years when we talk every day, and years when we go quiet for a while. I have learned not to confuse the two. Silence is not the same as distance, and distance is not the same as the end.',
      'So here is what I want for you, plainly: a life that fits you. Work that does not drain you. People who are honest with you. Health you do not have to worry about at thirty. Parents who are proud of you while they can still say it out loud.',
      'I hope you learn to rest without feeling guilty. I hope you stop comparing your timeline to everyone else\u2019s. I hope you keep your faith when things are slow, because most good things are slow.',
      'And when it gets heavy — and it will get heavy sometimes — you have a brother who picks up. Not because I have answers, but because you should not have to sit with it alone.',
      'May Allah write something good for you this year. Something better than what you are imagining.',
      'Happy birthday, Musa. I am glad you exist.',
    ],
  },
];
