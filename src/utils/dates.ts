const DAY = 24 * 60 * 60 * 1000;

export function startOfDay(d: Date | number): number {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x.getTime();
}

export function addDays(ms: number, n: number): number {
  const d = new Date(ms);
  d.setDate(d.getDate() + n);
  return startOfDay(d);
}

export function daysLeft(dueAt: number): number {
  return Math.round((startOfDay(dueAt) - startOfDay(Date.now())) / DAY);
}

export function formatDate(ms: number): string {
  return new Date(ms).toDateString();
}

export function statusText(dueAt: number, returned: boolean): string {
  if (returned) return 'Returned';
  const n = daysLeft(dueAt);
  if (n < 0) return `${-n} day${-n === 1 ? '' : 's'} overdue`;
  if (n === 0) return 'Due today';
  return `${n} day${n === 1 ? '' : 's'} left`;
}

export function statusColor(dueAt: number, returned: boolean): string {
  if (returned) return '#7f8c8d';
  const n = daysLeft(dueAt);
  if (n < 0) return '#c0392b';
  if (n <= 2) return '#e67e22';
  return '#27ae60';
}
