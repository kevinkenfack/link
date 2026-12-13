import { describe, expect, it } from "vitest";
import { pickChessRatings } from "@/lib/chess-stats";

describe("Statistiques Chess.com", () => {
  it("garde deux classements valides dans l’ordre rapid puis blitz", () => {
    expect(
      pickChessRatings({
        chess_rapid: { last: { rating: 1450 } },
        chess_blitz: { last: { rating: 1325 } },
        chess_bullet: { last: { rating: 1200 } },
      }),
    ).toEqual([
      { mode: "rapid", rating: 1450 },
      { mode: "blitz", rating: 1325 },
    ]);
  });

  it("ignore une réponse indisponible ou mal formée", () => {
    expect(pickChessRatings(null)).toEqual([]);
    expect(pickChessRatings({ chess_rapid: { last: { rating: "1450" } } })).toEqual([]);
  });
});
