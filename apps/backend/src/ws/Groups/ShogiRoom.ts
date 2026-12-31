import { ShogiError, ShogiSession, type Handicap, type NormalPieceKind, type ShogiTimerOptions, type Position, type ShogiStatus, type ShogiPosition } from "@packages/shogi";


type Props = {
  handicap: "hirate" | Handicap,
  timerOptions: ShogiTimerOptions
}

export type ShogiResult =
  | {
    success: false,
    errorName: ShogiError["errorName"]
  }
  | {
    success: true,
    status: ShogiStatus,
    message: string
  };


export class ShogiRoom {
  private readonly _session: ShogiSession;


  constructor({
    handicap,
    timerOptions
  }: Props) {
    this._session = ShogiSession.init[handicap](timerOptions);
  }


  public get currentSide() {
    return this._session.status.currentSide;
  }

  public get status() {
    return this._session.status;
  }


  public readonly startGame = (): ShogiResult => {
    return this.handlePlay(
      `Start match.`,
      () => this._session.start()
    );
  }

  public readonly stopGame = (): ShogiResult => {
    return this.handlePlay(
      `Stop match.`,
      () => this._session.stop()
    );
  }


  public readonly movePiece = (
    currentPos: ShogiPosition, nextPos: ShogiPosition, promote: boolean
  ): ShogiResult => {
    return this.handlePlay(
      `${this.currentSide} moved Piece.`,
      () => this._session.movePiece(currentPos, nextPos, promote)
    )
  }

  public readonly dropPiece = (
    position: ShogiPosition, piece: NormalPieceKind
  ): ShogiResult => {
    return this.handlePlay(
      `${this.currentSide} dropped Piece.`,
      () => this._session.dropPiece(position, piece)
    )
  }

  public readonly undo = (): ShogiResult => {
    return this.handlePlay(
      `Undo ${this.currentSide}'s play.`,
      () => this._session.undo()
    )
  }


  private readonly handlePlay = (
    message: string,
    fn: () => void
  ): ShogiResult => {
    try {
      fn();

      return {
        success: true,
        status: structuredClone(this._session.status),
        message
      };
    } catch (err) {
      if (!(err instanceof ShogiError)) {
        return {
          success: false,
          errorName: "INTERNAL_ERROR"
        };
      }

      return {
        success: false,
        errorName: err.errorName
      };
    }
  }
}
