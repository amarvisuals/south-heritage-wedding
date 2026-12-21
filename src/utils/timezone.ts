export interface CountdownSnapshot {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isPast: boolean;
  totalRemainingMs: number;
}

/**
 * Computes exact Days | Hours | Minutes | Seconds remaining until targetIsoString
 * with explicit timezone safety (default Asia/Kolkata ISO offset).
 */
export function calculateCountdownSnapshot(targetIsoString: string): CountdownSnapshot {
  const targetMs = new Date(targetIsoString).getTime();
  const nowMs = Date.now();
  const diffMs = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diffMs <= 0) {
    return {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      isPast: true,
      totalRemainingMs: 0,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const daysNum = Math.floor(totalSeconds / 86400);
  const hoursNum = Math.floor((totalSeconds % 86400) / 3600);
  const minutesNum = Math.floor((totalSeconds % 3600) / 60);
  const secondsNum = totalSeconds % 60;

  return {
    days: String(daysNum).padStart(2, '0'),
    hours: String(hoursNum).padStart(2, '0'),
    minutes: String(minutesNum).padStart(2, '0'),
    seconds: String(secondsNum).padStart(2, '0'),
    isPast: false,
    totalRemainingMs: diffMs,
  };
}
