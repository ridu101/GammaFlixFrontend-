export function formatTimecode(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "00:00";
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.floor(totalSeconds % 60);
  const pad = (n) => String(n).padStart(2, "0");
  if (hrs > 0) {
    return `${hrs}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function parseDurationToSeconds(durationStr) {
  if (!durationStr) return 5400;
  const hMatch = durationStr.match(/(\d+)h/);
  const mMatch = durationStr.match(/(\d+)m/);
  const hours = hMatch ? parseInt(hMatch[1], 10) : 0;
  const mins = mMatch ? parseInt(mMatch[1], 10) : 0;
  const total = hours * 3600 + mins * 60;
  return total > 0 ? total : 5400;
}

export function getTitleHref(item) {
  if (!item) return "/";
  if (item.type === "channel") return `/live-tv?channel=${encodeURIComponent(item.id)}`;
  if (item.type === "music" || item.type === "sport") return `/watch/${item.id}`;
  return `/title/${item.slug || item.id}`;
}

export function getWatchHref(item) {
  if (!item) return "/";
  if (item.type === "channel") return `/live-tv?channel=${encodeURIComponent(item.id)}`;
  return `/watch/${item.id}`;
}
