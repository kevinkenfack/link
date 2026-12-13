import { createServerFn } from "@tanstack/react-start";
import { content } from "@/data/content";
import { pickChessRatings, type ChessRating } from "./chess-stats";

/** Lecture publique sans données du visiteur transmise directement à Chess.com. */
export const getChessRatings = createServerFn({ method: "GET" }).handler(
  async (): Promise<ChessRating[]> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);

    try {
      const response = await fetch(
        `https://api.chess.com/pub/player/${content.chess.username}/stats`,
        {
          signal: controller.signal,
          headers: { Accept: "application/json" },
          redirect: "manual",
        },
      );
      if (!response.ok) return [];
      return pickChessRatings(await response.json());
    } catch {
      return [];
    } finally {
      clearTimeout(timer);
    }
  },
);
