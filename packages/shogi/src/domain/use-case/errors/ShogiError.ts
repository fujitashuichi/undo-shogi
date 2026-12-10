import { GameError } from "../../entity/errors/gameError.js";
import { KifError } from "../../entity/errors/kifError.js";
import { LogicError } from "../../entity/errors/logicError.js";
import { MovementError } from "../../entity/errors/movementErrors.js";
import { PieceError } from "../../entity/errors/pieceError.js";
import { RulesError } from "../../entity/errors/rulesError.js";
import { TimerError } from "../../entity/errors/timerError.js";
import { nameMessageMap } from "./errorMessages.js";
import type { ShogiErrorName } from "./errorName.js";


export class ShogiError extends Error {
  constructor (
    readonly errorName: ShogiErrorName,
  ) {
    super();
    this.name = "ShogiError";
    this.message = nameMessageMap[errorName];
  }
}



export const convertToShogiError = (err: unknown) => {
  if (
    err instanceof LogicError ||
    err instanceof MovementError ||
    err instanceof PieceError ||
    err instanceof RulesError ||
    err instanceof GameError ||
    err instanceof KifError ||
    err instanceof PieceError ||
    err instanceof TimerError
  ) {
    return new ShogiError(err.errorName);
  }

  return new ShogiError("INTERNAL_ERROR");
}
