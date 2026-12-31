import { ServerShogiMessage } from "@packages/ws-messages";
import { ShogiDeps } from "../../shogiDeps.types";

export const shogiLogic = (
  message: ServerShogiMessage,
  shogiDeps: ShogiDeps
) => {
  const { shogiErrorCtx, shogiStatusCtx } = shogiDeps;
  const { setErrorName } = shogiErrorCtx;
  const { setStatus, setCurrentBoard, setCurrentTime } = shogiStatusCtx;

  if (!message.success) {
    setErrorName(message.errorName);
    return;
  }

  setStatus(message.body.status);
  setCurrentBoard(message.body.status.history.at(-1) ?? null);
  setCurrentTime(message.body.status.remainingSeconds);
}
