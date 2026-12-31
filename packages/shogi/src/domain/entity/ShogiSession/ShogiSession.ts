import type { NormalPieceKind } from "#/schemas/primitive/piece.js";
import type { Position, ShogiPosition } from "#/schemas/primitive/algebraic.js";
import { shogiErrorHandler } from "./errors/shogiErrorHandler.js";
import { initializers } from "./initializers.js";
import type { ShogiStatus } from "#/schemas/structural/shogiSession.js";
import type { Game } from "#/domain/value-object/Game/Game.js";
import type { Timer } from "../Timer/Timer.js";
import { toLogicPosition } from "../../../tools/math/convertPosition.js";


export class ShogiSession {
  private _game: Game;
  private readonly _timer: Timer;

  constructor(
    game: Game,
    timer: Timer
  ) {
    this._game = game;
    this._timer = timer;
  }


  public get status(): ShogiStatus {
    return shogiErrorHandler((): ShogiStatus => {
      const history = this._game.status.history;

      return {
        gameEndStatus: this._game.status.gameEndStatus,
        remainingSeconds: this._timer.remainingSeconds,
        history: history.map(gameState => {
          return {
            board: gameState.board.squares.map(row =>
              row.map(square => square ? { side: square.side, piece: square.kind } : undefined)
            ),
            hands: gameState.hands.pieceRecord
          }
        }),
        currentSide: this._game.status.history.at(-1)!.currentSide
      };
    });
  }


  public static readonly init = {
    ...initializers
  }



  public readonly start = () => {
    shogiErrorHandler(() => {
      this._timer.startTimer();
    });
  }
  public readonly stop = () => {
    shogiErrorHandler(() => {
      this._timer.stopTimer();
    });
  }


  public readonly movePiece = (currentPos: ShogiPosition, nextPos: ShogiPosition, promote: boolean) => {
    shogiErrorHandler(() => {
      this._game = this._game.movePiece(
        toLogicPosition(currentPos),
        toLogicPosition(nextPos),
        promote
      );
      this._timer.turnSide();
    });
  }

  public readonly dropPiece = (position: ShogiPosition, kind: NormalPieceKind) => {
    shogiErrorHandler(() => {
      this._game = this._game.dropPiece(toLogicPosition(position), kind);
      this._timer.turnSide();
    });
  }

  public readonly undo = () => {
    shogiErrorHandler(() => {
      this._game = this._game.undo();
      this._timer.undo();
    });
  }
}
