import { useEffect, useState } from 'react';

function remaining(target) {
  const ms = Math.max(0, new Date(target) - Date.now());
  return {
    done: ms === 0,
    days: Math.floor(ms / 864e5),
    hours: Math.floor(ms / 36e5) % 24,
    minutes: Math.floor(ms / 6e4) % 60,
    seconds: Math.floor(ms / 1e3) % 60,
  };
}

/** Sisa waktu menuju `target` (ISO string), diperbarui tiap detik. */
export function useCountdown(target) {
  const [value, setValue] = useState(() => remaining(target));
  useEffect(() => {
    const timer = setInterval(() => setValue(remaining(target)), 1000);
    return () => clearInterval(timer);
  }, [target]);
  return value;
}
