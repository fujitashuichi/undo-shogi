import { logger } from "@packages/tools";
import { onMessageEvent } from "./onMessageEvent";
import { ShogiDeps } from "./shogiDeps.types";
import { SocketStatusCtx, useSocketStatus } from "../contexts/socketStatus";


export const setupWsEvents = (
  ws: WebSocket,
  setStatus: SocketStatusCtx["setStatus"],
  shogiDeps: ShogiDeps
) => {
  ws.onopen = () => {
    setStatus("opened");
    logger.info("Connection opened successfully.");
  }

  ws.onclose = () => {
    setStatus("closed");
    logger.info("Connection closed.");
  }

  ws.onerror = () => {
    setStatus("closed");
    logger.info("Connection error.");
  }

  ws.onmessage = (event) => {
    onMessageEvent(event.data, shogiDeps);
  }
}
