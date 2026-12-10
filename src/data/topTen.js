import { CARTOONS } from "./cartoons.js";
import { DRAMAS } from "./dramas.js";
import { MOVIES } from "./movies.js";

const byId = (pool, id) => pool.find((item) => item.id === id);

const TOP_TEN_CONFIG = [
  { source: MOVIES, id: "movie-002", rank: 1, categoryLabel: "Bangla Classic" },
  { source: MOVIES, id: "movie-001", rank: 2, categoryLabel: "Sci-Fi Thriller" },
  { source: DRAMAS, id: "drama-001", rank: 3, categoryLabel: "Drama" },
  { source: MOVIES, id: "movie-007", rank: 4, categoryLabel: "Bangla Classic" },
  { source: MOVIES, id: "movie-003", rank: 5, categoryLabel: "Action" },
  { source: DRAMAS, id: "drama-002", rank: 6, categoryLabel: "Romantic Drama" },
  { source: CARTOONS, id: "cartoon-001", rank: 7, categoryLabel: "Kids Cartoon" },
  { source: MOVIES, id: "movie-004", rank: 8, categoryLabel: "Bangla Romance" },
  { source: DRAMAS, id: "drama-006", rank: 9, categoryLabel: "Mystery Drama" },
  { source: MOVIES, id: "movie-006", rank: 10, categoryLabel: "Action Thriller" },
];

/**
 * Curated GammaFlix Top 10 most popular content items (01–10).
 * Prepared for future Laravel API ranking endpoint replacement.
 */
export const TOP_TEN = TOP_TEN_CONFIG.map(
  ({ source, id, rank, categoryLabel }) => {
    const item = byId(source, id);
    if (!item) return null;
    return {
      ...item,
      rank,
      categoryLabel,
    };
  }
).filter(Boolean);
