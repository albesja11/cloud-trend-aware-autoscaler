import { useEffect, useState } from 'react';
import type { AutoscalerStatus } from './types';

export const STATUS_URL: string =
  import.meta.env.VITE_STATUS_URL || 'http://localhost:8080/status';
const POLL_MS = 3000;
const TIMEOUT_MS = 5000;

export interface Poll {
  status: AutoscalerStatus | null;  // last good response, kept when a poll fails
  failed: boolean;                  // true if the latest poll failed
  polledAt: number;
}

/** Polls the status API. Each poll waits for the previous one, so slow replies never pile up. */
export function useStatus(): Poll {
  const [poll, setPoll] = useState<Poll>({ status: null, failed: false, polledAt: 0 });

  useEffect(() => {
    let stopped = false;
    let timer: number | undefined;

    async function tick() {
      let status: AutoscalerStatus | null = null;
      try {
        const res = await fetch(STATUS_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (res.ok) status = await res.json();
      } catch {
        // Network error, timeout or bad JSON: reported as a failed poll below.
      }
      if (stopped) return;
      setPoll((prev) => ({
        status: status ?? prev.status,
        failed: status === null,
        polledAt: Date.now(),
      }));
      timer = window.setTimeout(tick, POLL_MS);
    }

    tick();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, []);

  return poll;
}
