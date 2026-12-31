import type { ClientShogiMessage } from "@packages/ws-messages";
import type { ShogiResult, ShogiRoom } from "../../../../../Groups/ShogiRoom";


export const executeShogi = (
  onResult: (result: ShogiResult) => void,
  shogiRoom: ShogiRoom,
  message: ClientShogiMessage
) => {
  const command = message.command;


  if (
    command === "startGame" ||
    command === "stopGame" ||
    command === "undo"
  ) {
    const result = shogiRoom[command]();
    return onResult(result);
  }


  if (command === "dropPiece") {
    const result = shogiRoom.dropPiece(
      message.body.to,
      message.body.kind
    );
    return onResult(result);
  }

  if (command === "movePiece") {
    const result = shogiRoom.movePiece(
      message.body.from,
      message.body.to,
      message.body.promote
    );
    return onResult(result);
  }
}
