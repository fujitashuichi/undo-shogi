// memo: 目的の駒自身を効きから省く → 「自分sideの駒がある場所を省く」に含まれるため不要

import type { Position } from "#/schemas/primitive/algebraic.js";
import type { Board } from "../../../Board/Board.js";
import { searchPiecesBySide } from "../../searchPiecesBySide.js";
import { isInBoard } from "../isInArea/isInBoard.js";
import type { Side } from "#/schemas/primitive/players.js";
import type { PieceVectors } from "../../motions/types.js";
import { collectInfinityVector } from "./collectInfinityVector.js";


const byPiece = (board: Board, piecePos: Position): Position[] => {
  let positionsUnderAttack: Position[] = [];

  const piece = board.squares[piecePos.y]![piecePos.x];
  if (!piece) return [];

  const vectors: PieceVectors = piece.motion.vectors;

  vectors.forEach(vector => {
    const dx = vector.dx;
    const dy = vector.dy;

    let x = piecePos.x + dx;
    let y = piecePos.y + dy;


    if (vector.infinity) {
      positionsUnderAttack.push(
        ...collectInfinityVector(board, piece, x, y, dx, dy)
      );
    } else {
      if (!isInBoard(x, y)) return;

      const targetPiece = board.squares[y]![x];

      if (targetPiece?.side === piece.side) {
        return;
      }

      positionsUnderAttack.push({ x, y });
    };
  });

  return positionsUnderAttack;
}


const all = (board: Board, side: Side): Position[] => {
  let positionsUnderAttack: Position[] = [];

  const piecePosList: Position[] = searchPiecesBySide.returnPositions(board, side);

  piecePosList.forEach(pos => {
    positionsUnderAttack.push(
      ...byPiece(board, pos)
    );
  });

  return positionsUnderAttack;
}


export const positionsUnderAttack = {
  byPiece,
  all
}
