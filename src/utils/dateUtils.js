/**
 * Format date for display (e.g. "Mar 1, 2025")
 */
export function formatDate(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Get start of week (Sunday) for a given date
 */
export function getStartOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay();
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/**
 * Get end of week (Saturday 23:59:59)
 */
export function getEndOfWeek(date) {
  const start = getStartOfWeek(date);
  return start + 7 * 24 * 60 * 60 * 1000 - 1;
}

/**
 * Check if timestamp is within current week
 */
export function isThisWeek(timestamp) {
  const now = Date.now();
  const start = getStartOfWeek(now);
  const end = getEndOfWeek(now);
  return timestamp >= start && timestamp <= end;
}
