import { logger } from "@packages/tools";
import { ServerMessage } from "@packages/ws-messages";
import { systemLogic } from "./logic/system/systemLogic";
import { sessionLogic } from "./logic/session/sessionLogic";
import { shogiLogic } from "./logic/shogi/shogiLogic";
import { ShogiDeps } from "./shogiDeps.types";

export const messageRouter = (
  message: ServerMessage,
  ShogiDeps: ShogiDeps
) => {
  switch (message.type) {
    case "system":
      systemLogic(message, ShogiDeps);
      break;

    case "session":
      sessionLogic(message, ShogiDeps);
      break;

    case "shogi":
      shogiLogic(message, ShogiDeps);
      break;


    default:
      logger.fatal("Invalid data.");
  }
}
