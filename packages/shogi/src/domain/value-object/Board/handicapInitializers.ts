import type { Handicap } from "#/schemas/primitive/handicap.js";
import { Board } from "./Board.js";
import { eightPieceHandicapSquares } from "./squares/eightPieceHandicap.js";
import { fourPieceHandicapSquares } from "./squares/fourPieceHandicap.js";
import { rookHandicapSquares } from "./squares/rookHandicap.js";
import { bishopHandicapSquares } from "./squares/bishopHandicap.js";
import { lanceHandicapSquares } from "./squares/lanceHandicap.js";
import { sixPieceHandicapSquares } from "./squares/sixPieceHandicap.js";
import { tenPieceHandicapSquares } from "./squares/tenPieceHandicap.js";
import { twoPieceHandicapSquares } from "./squares/twoPieceHandicap.js";

export const handicapInitializers: Record<Handicap, () => Board> = {
  rookHandicap: () => {
    return new Board(rookHandicapSquares)
  },

  bishopHandicap: () => {
    return new Board(bishopHandicapSquares)
  },

  lanceHandicap: () => {
    return new Board(lanceHandicapSquares)
  },

  twoPieceHandicap: () => {
    return new Board(twoPieceHandicapSquares)
  },

  fourPieceHandicap: () => {
    return new Board(fourPieceHandicapSquares)
  },

  sixPieceHandicap: () => {
    return new Board(sixPieceHandicapSquares)
  },

  eightPieceHandicap: () => {
    return new Board(eightPieceHandicapSquares)
  },

  tenPieceHandicap: () => {
    return new Board(tenPieceHandicapSquares)
  }
}
