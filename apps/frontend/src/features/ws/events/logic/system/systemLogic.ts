import { ServerSystemMessage } from "@packages/ws-messages";
import { ShogiDeps } from "../../shogiDeps.types";

export const systemLogic = (
  message: ServerSystemMessage,
  shogiDeps: ShogiDeps
) => {
  const { systemErrorCtx } = shogiDeps;
  const { setErrorName } = systemErrorCtx;

  setErrorName(message.errorName);
}
