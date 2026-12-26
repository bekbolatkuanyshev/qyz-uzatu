/** Reads the date as written in the config, so it never shifts with the guest's time zone. */
export function formatEventDate(iso: string, months: string[]) {
  const [year, month, day] = iso.slice(0, 10).split('-').map(Number);
  return { day: String(day), month: months[month - 1], year: String(year) };
}

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

export function getTimeLeft(target: number, now = Date.now()): TimeLeft {
  const total = Math.max(0, Math.floor((target - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    finished: total === 0,
  };
}
