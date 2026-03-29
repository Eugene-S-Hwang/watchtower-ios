export function extractPersonName(roomName: string): string {
  const possessiveMatch = roomName.match(/^(\w+)'s\s/i);
  if (possessiveMatch) return possessiveMatch[1];
  return 'them';
}

export function timeAgo(seconds: number): string {
  const s = Math.max(0, Math.floor(Date.now() / 1000 - seconds));
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  return `${Math.floor(s / 3600)}h ago`;
}
