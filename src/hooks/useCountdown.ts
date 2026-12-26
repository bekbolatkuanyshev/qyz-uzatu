import { useEffect, useState } from 'react';
import { getTimeLeft } from '../lib/date';

export function useCountdown(iso: string) {
  const target = new Date(iso).getTime();
  const [left, setLeft] = useState(() => getTimeLeft(target));

  useEffect(() => {
    const timer = window.setInterval(() => setLeft(getTimeLeft(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return left;
}
