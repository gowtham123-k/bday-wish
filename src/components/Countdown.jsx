import { useEffect, useState } from 'react';
import config from '../config/config.js';

function getTimeLeft() {
  const [year, month, day] = config.birthdayDate.split('-').map(Number);
  const difference = new Date(year, month - 1, day).getTime() - Date.now();
  if (difference <= 0) return null;
  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference % 86400000) / 3600000),
    minutes: Math.floor((difference % 3600000) / 60000),
    seconds: Math.floor((difference % 60000) / 1000),
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <aside className="countdown-chip" aria-live="polite">
      <span className="countdown-label">{timeLeft ? 'UNTIL THE BIG DAY' : 'TODAY IS YOUR DAY ✦'}</span>
      {timeLeft && <span className="countdown-values">
        {Object.entries(timeLeft).map(([label, value]) => (
          <span className="countdown-unit" key={label}><b>{String(value).padStart(2, '0')}</b><small>{label.slice(0, 1)}</small></span>
        ))}
      </span>}
    </aside>
  );
}
