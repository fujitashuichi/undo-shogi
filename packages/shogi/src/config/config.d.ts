import type { PieceVectors } from "../domain/value-object/Piece/motions/types.ts";

interface BoardConfig {
  boardSize: number;
  promotionZone: number;
}

interface PieceConfig {
  motion: {
    vectors: PieceVectors
  };
}
