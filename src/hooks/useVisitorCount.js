import { useEffect, useState } from 'react';

// Simple visitor counter using localStorage.
// Each unique browser session is counted once per 24 hours.
// For production, replace with a real analytics service like Plausible or Umami.

export function useVisitorCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const STORAGE_KEY  = 'pf_visitor_count';
    const SESSION_KEY  = 'pf_visited_today';
    const now          = Date.now();
    const ONE_DAY      = 24 * 60 * 60 * 1000;

    // Get current total
    const stored  = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);
    const lastVisit = parseInt(localStorage.getItem(SESSION_KEY) || '0', 10);

    // Only increment if this browser hasn't visited in the last 24h
    if (!lastVisit || now - lastVisit > ONE_DAY) {
      const newCount = stored + 1;
      localStorage.setItem(STORAGE_KEY, newCount);
      localStorage.setItem(SESSION_KEY, now);
      setCount(newCount);
    } else {
      setCount(stored);
    }
  }, []);

  return count;
}
