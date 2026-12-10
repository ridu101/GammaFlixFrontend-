import { DRAMAS } from "./dramas.js";
import { MOVIES } from "./movies.js";

const byId = (pool, id) => pool.find((item) => item.id === id);

const HOT_AND_FRESH_CONFIG = [
  { source: MOVIES, id: "movie-001", freshBadge: "HOT", categoryLabel: "Sci-Fi Thriller" },
  { source: DRAMAS, id: "drama-001", freshBadge: "NEW", categoryLabel: "Bangla Drama" },
  { source: MOVIES, id: "movie-002", freshBadge: "HOT", categoryLabel: "Bangla Cinema" },
  { source: DRAMAS, id: "drama-002", freshBadge: "NEW", categoryLabel: "Romantic Drama" },
  { source: MOVIES, id: "movie-003", freshBadge: "NEW", categoryLabel: "Action Sci-Fi" },
  { source: MOVIES, id: "movie-005", freshBadge: "HOT", categoryLabel: "Mystery Thriller" },
  { source: DRAMAS, id: "drama-006", freshBadge: "NEW", categoryLabel: "Thriller Drama" },
  { source: MOVIES, id: "movie-006", freshBadge: "HOT", categoryLabel: "Action" },
  { source: MOVIES, id: "movie-004", freshBadge: "NEW", categoryLabel: "Romantic Film" },
  { source: MOVIES, id: "movie-009", freshBadge: "NEW", categoryLabel: "Bangla Romance" },
];

/**
 * Curated Hot and Fresh collection of newly released & trending movies, dramas,
 * and entertainment premieres. Designed to be replaced by a Laravel API response.
 */
export const HOT_AND_FRESH = HOT_AND_FRESH_CONFIG.map(
  ({ source, id, freshBadge, categoryLabel }) => {
    const item = byId(source, id);
    if (!item) return null;
    return {
      ...item,
      freshBadge,
      categoryLabel,
    };
  }
).filter(Boolean);
