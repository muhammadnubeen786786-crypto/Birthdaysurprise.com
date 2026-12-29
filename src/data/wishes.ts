/**
 * WORLD 06 — REVEAL
 * Five separate wishes (each 14 lines, each with its own emotional register),
 * the complete birthday message, and the short wishes preserved from the
 * first version of the page.
 */

export interface Wish {
  id: string;
  label: string;
  title: string;
  kicker: string;
  lines: string[];
}

export const WISHES: Wish[] = [
  {
    id: 'year-ahead',
    label: 'The year ahead',
    title: 'For the Year Ahead',
    kicker: 'Wish one · future success and duas',
    lines: [
      'Musa, before anything else: I hope this year is kind to you.',
      'Not the loud kind of kind — the quiet, steady kind that shows up on ordinary Tuesdays.',
      'I hope your work starts recognising what you put into it.',
      'I hope the results you have been waiting for arrive without you having to beg for them.',
      'I hope money stops being a source of stress and starts being a tool you can use.',
      'I hope you get to study the thing you actually care about, not just the thing that was convenient.',
      'I hope your health holds up — sleep, food, the boring things nobody thanks you for.',
      'I hope your family stays safe, and that you get to be the reason they relax a little.',
      'I hope your duas come back to you in ways you did not plan for.',
      'I hope you meet people who take you seriously and then make you laugh.',
      'I hope you fail at something small early, so you learn you can survive it.',
      'I hope you keep your confidence without losing your manners.',
      'And I hope, somewhere in all of that, you remember you have a brother who is genuinely happy for you.',
      'May Allah make the road easier than you expect. Happy birthday, Musa.',
    ],
  },
  {
    id: 'class-seven',
    label: 'Class 7',
    title: 'For the Kid from Class 7',
    kicker: 'Wish two · school, corridors, ordinary days',
    lines: [
      'This one is for the version of you that walked into Class 7 in 2024 with no idea what was coming.',
      'You were just a kid in a classroom, same as me, trying to get through the day.',
      'Somewhere between the lessons and the noise, we found each other.',
      'I still think about how much of our friendship happened inside a school timetable.',
      'The corridor. The bench. The last ten minutes before the bell.',
      'The complaints about homework that we both knew we would do anyway.',
      'The jokes that made no sense to anyone outside our little circle.',
      'The way a boring period could turn into the best part of the week.',
      'We were not trying to make memories. That is exactly why they turned out good.',
      'If I could send one thing back to that classroom, it would be a warning: pay attention, this one stays.',
      'Because years later, I am still here, writing an entire universe for you.',
      'Same kid. Same friend. Bigger sky.',
      'Happy birthday to the boy from Class 7 — and to the man he is turning into.',
      'Allah tumhein hamesha khush rakhe.',
    ],
  },
  {
    id: 'arguments',
    label: 'The arguments',
    title: 'For the Pointless Arguments',
    kicker: 'Wish three · teasing, ego, and staying anyway',
    lines: [
      'Let us be honest: we are extremely good at arguing about absolutely nothing.',
      'A sentence said in the wrong tone. A joke that landed badly. A reply that took too long.',
      'And suddenly it is a whole thing.',
      'You annoy me. I am fairly sure I annoy you more.',
      'You have a talent for saying the one thing that gets under my skin.',
      'I have a talent for turning a small thing into a lecture.',
      'We have spent hours on arguments a stranger would not survive listening to.',
      'And yet here we are, still talking.',
      'I think that is what I actually like about us.',
      'We do not agree on everything. We do not even agree on most things.',
      'But we keep coming back to the same table.',
      'So here is my birthday wish for you: may you always have someone who argues with you properly.',
      'Someone who tells you the truth, laughs at your worst joke, and stays anyway.',
      'You already do. Happy birthday, Musa.',
    ],
  },
  {
    id: 'silence',
    label: 'The silence',
    title: 'For the Silence We Survived',
    kicker: 'Wish four · misunderstanding and the way back',
    lines: [
      'I want to talk about the part of our story that is not comfortable.',
      'The misunderstanding. The pride. The months where neither of us picked up the phone.',
      'I have replayed it more times than I would like to admit.',
      'I said things I should have said differently.',
      'I let my ego speak for me when I should have let my care speak.',
      'And I put a weight on you that you never asked to carry.',
      'For all of that, I am sorry. Properly sorry, not politely sorry.',
      'What I learned is that silence is expensive.',
      'It costs you the small things first — the random message, the joke, the update about nothing.',
      'And then it costs you the big things.',
      'But we came back. In September, by October, we were talking again.',
      'That is the part I am proud of. Not that we never fought — that we never let it be final.',
      'So this year, my wish is simple: may we always find the way back.',
      'And may we always be worth coming back to.',
    ],
  },
  {
    id: 'after',
    label: 'Every year after',
    title: 'For Every Year After This',
    kicker: 'Wish five · brotherhood, plainly',
    lines: [
      'This is the last wish, so let me say the thing I actually mean.',
      'You are not just someone I know from school.',
      'You are the person I check on without being asked.',
      'The one I want to tell first when something good happens.',
      'The one I want to hear from when something goes wrong.',
      'That is not a small thing. Most people never get one of those.',
      'I hope we get old and still find this funny.',
      'I hope we argue about something stupid in ten years and laugh about it in eleven.',
      'I hope I get to watch you succeed at whatever you decide to become.',
      'I hope you get to watch me try, and fail, and try again.',
      'I hope we collect more of these years — the ordinary ones, the hard ones, the ones worth remembering.',
      'And I hope you always know that whatever changes, this does not.',
      'Mere liye tum sirf dost nahi ho. Tum chhote bhai ki tarah ho.',
      'Happy birthday, Musa. Here is to every year after this one.',
    ],
  },
];

export const COMPLETE_MESSAGE = {
  title: 'The Whole Thing, in One Letter',
  kicker: 'The complete birthday message',
  paragraphs: [
    'Musa,',
    'There is a version of this website that would have been easier to build. A page, a cake, a few photographs, done. I did not want to make that one. I wanted to make something you could walk through — because that is closer to what you have actually been in my life: not a single message, but a place I keep coming back to.',
    'We met in Class 7 in 2024. Nothing about that day suggested it would end up here, in a small universe I built at night because your birthday was coming. We were just two boys in a classroom. But somewhere between the lessons and the noise, you became one of the few people I actually check on.',
    'I am not going to pretend the friendship has been perfect. We have argued about things that would embarrass us both if listed. We have said the wrong sentence in the wrong tone and then let pride do the talking for months. There was a stretch where we did not speak at all, and I carried that silence longer than I should have.',
    'So let me say it plainly, in a place you can come back to: I am sorry for the times I hurt you. I overreacted. I said things badly. I put weight on you that a friend should not have to carry. You never owed me an explanation for any of it, and you gave me one anyway when you came back in September.',
    'That is the thing I keep returning to. Not that we fought — that we returned. By October 2025 the signal was back, and it was as if the pause had never been there. That is rare, Musa. Most people let silence win.',
    'I do not know what you will be doing when you read this. I hope you are healthy. I hope the work you are doing is the kind that makes you feel like yourself. I hope your family is well and that you are the reason they smile a little easier. I hope you have people around you who take you seriously and still make you laugh until your stomach hurts.',
    'And I hope you know that whatever you decide to become, you have a brother in the front row. Not the kind who only shows up for the good parts. The kind who picks up the phone at a bad hour, who tells you the truth even when it is annoying, and who will still be here when the celebrating is over.',
    'You are not my brother by blood. You are my brother by every ordinary day we chose to keep.',
    'Happy birthday, Musa. May Allah bless you with happiness, good health, and endless opportunities — and may this year be the one where all the quiet work finally pays off.',
  ],
  signature: ['With respect and best wishes,', 'Your friend and brother,', 'Mubeen'],
};

/** Short wishes preserved verbatim from the first version of the page. */
export const FIRST_EDITION_WISHES = [
  'May your smile always stay this genuine.',
  'May every plan you make actually work out.',
  'May the people around you value you the way you deserve.',
  'May this year bring you closer to everything you are working for.',
  'May happiness find you wherever you go.',
  'May you laugh more than you stress.',
];
