import type { Side } from "#/index.js";
import type { Board } from "../../../../value-object/Board/Board.js";
import { MovementError } from "../../../errors/movementErrors.js";
import { isChecked } from "./isChecked.js";


export const violateSelfCheck = (nextBoard: Board, side: Side) => {
  if (isChecked(nextBoard, side)) {
    throw new MovementError("SELF_CHECKED");
  }

  return nextBoard;
}
