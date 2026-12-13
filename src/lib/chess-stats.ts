export type ChessRating = { mode: string; rating: number };

/** Garde les deux premiers classements publics valides, dans l'ordre de la référence. */
export function pickChessRatings(data: unknown): ChessRating[] {
  if (!data || typeof data !== "object") return [];
  const source = data as Record<string, { last?: { rating?: unknown } }>;
  const ratings: ChessRating[] = [];

  for (const mode of ["rapid", "blitz", "bullet", "daily"]) {
    const rating = source[`chess_${mode}`]?.last?.rating;
    if (typeof rating === "number" && Number.isFinite(rating) && ratings.length < 2) {
      ratings.push({ mode, rating });
    }
  }

  return ratings;
}
