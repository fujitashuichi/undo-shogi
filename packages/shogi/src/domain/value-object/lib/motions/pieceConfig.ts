import type { Side } from "#/schemas/primitive/players.js";
import type { ShogiPiece } from "#/domain/value-object/Piece/Piece.js";
import { motionMap } from "./motionMap.js";
import type { PieceConfig } from "../../../../config/config.js";
import type { PieceVectors } from "./types.js";


const adjustVectors = (side: Side, kind: ShogiPiece["kind"]) => {
  const direction = side === "Sente" ? -1 : 1;
  const vectors: PieceVectors = motionMap[kind].vectors;

  return vectors.map(vector => {
    return {
      dx: vector.dx * (direction * -1),
      dy: vector.dy * direction,
      infinity: vector.infinity
    }
  })
};


export const pieceConfig = (side: Side, kind: ShogiPiece["kind"]): PieceConfig => {
  return {
    motion: {
      vectors: adjustVectors(side, kind)
    }
  }
}
