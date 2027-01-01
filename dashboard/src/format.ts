export function formatNumber(value: number | null | undefined): string {
  return value == null ? '–' : value.toLocaleString(undefined, { maximumFractionDigits: 1 });
}

/** Local time with seconds, since checks are less than a minute apart. */
export function formatTime(time: string | number): string {
  return new Date(time).toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  });
}

export function formatMinute(time: number): string {
  return new Date(time).toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
}
