import { ServerSessionMessage } from "@packages/ws-messages";
import { ShogiDeps } from "../../shogiDeps.types";

export const sessionLogic = (
  message: ServerSessionMessage,
  shogiDeps: ShogiDeps
) => {
  const { sessionCtx, sessionErrorCtx } = shogiDeps;
  const { setStatus, setSession } = sessionCtx;
  const { setErrorName } = sessionErrorCtx;

  if (!message.success) {
    setErrorName(message.errorName);
    return;
  }

  setStatus("matched");
  setSession(message.body);
}
