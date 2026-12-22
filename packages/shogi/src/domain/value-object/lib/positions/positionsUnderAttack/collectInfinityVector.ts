import type { Position } from "#/schemas/primitive/algebraic.js";
import type { Board } from "../../../Board/Board.js";
import type { ShogiPiece } from "../../../Piece/Piece.js";
import { isInBoard } from "../isInArea/isInBoard.js";


export const collectInfinityVector = (
  board: Board,
  piece: ShogiPiece,
  x: number, y: number,
  dx: number, dy: number
): Position[] => {
  if (!isInBoard(x, y)) return [];

  let positionsUnderAttack: Position[] = [];

  while (isInBoard(x, y)) {
    const targetPiece = board.squares[y]![x];

    if (targetPiece) {
      if (targetPiece.side !== piece.side) {
        positionsUnderAttack.push({ x, y });
      }

      break;
    } else {
      positionsUnderAttack.push({ x, y });
    }

    x += dx;
    y += dy;
  }

  return positionsUnderAttack;
}
