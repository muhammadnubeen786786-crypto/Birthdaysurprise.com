/** Birthday countdown target: 28 January 2027, Pakistan Standard Time. */
export const BIRTHDAY_ISO = '2027-01-28T00:00:00+05:00';
export const BIRTHDAY = new Date(BIRTHDAY_ISO);

export interface Countdown {
  passed: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

export function getCountdown(now: number = Date.now()): Countdown {
  const total = BIRTHDAY.getTime() - now;
  if (total <= 0) {
    return { passed: true, days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  }
  const seconds = Math.floor(total / 1000);
  return {
    passed: false,
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
    total,
  };
}

export const pad = (n: number) => String(n).padStart(2, '0');

export const birthdayLabel = '28 · 01 · 2027';
