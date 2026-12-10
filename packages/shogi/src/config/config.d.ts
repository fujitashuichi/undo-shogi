import type { PieceVectors } from "./motions/types.ts";

interface BoardConfig {
  boardSize: number;
  promotionZone: number;
}

interface PieceConfig {
  motion: {
    vectors: PieceVectors
  };
}
