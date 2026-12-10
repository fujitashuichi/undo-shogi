import type { Side } from "#/schemas/primitive/players.js";
import type { PieceKind } from "#/schemas/primitive/piece.js";
import type { ShogiPiece } from "./Piece.js";
import type { PieceConfig } from "#/config/config.js";
import { motionMap } from "../lib/motions/motionMap.js";
import type { PieceVectors } from "../lib/motions/types.js";


export const calcPieceMotion = (side: Side, pieceKind: PieceKind): ShogiPiece["motion"] => {
  const baseMotion: PieceConfig["motion"] = motionMap[pieceKind];
  const direction = side === "Sente" ? -1 : 1;

  const baseVectors: PieceVectors = baseMotion.vectors;
  const vectors = baseVectors.map(vector => {
    const dx = vector.dx * (direction * -1);
    const dy = vector.dy * direction;

    return { ...vector, dx, dy };
  });

  return {
    ...baseMotion,
    vectors
  }
}
