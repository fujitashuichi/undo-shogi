"use client";

import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { socketCtx } from "./socketCtx";
import { setupWsEvents } from "../events/wsEvents";
import { useShogiSession } from "@/features/shogi/session/contexts/sessionCtx";
import { useSessionError } from "@/features/shogi/session/contexts/ErrorCtx";
import { useShogiError } from "@/features/shogi/gameStatus/contexts/ErrorCtx";
import { useShogiStatus } from "@/features/shogi/gameStatus/contexts/StatusCtx";
import { useSystemError } from "@/features/shogi/system/contexts/errorCtx";
import { useSocketStatus } from "./socketStatus";

const BE_URL = "ws://localhost:3000/shogi";

export function SocketProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const { setStatus } = useSocketStatus();
  const sessionCtx = useShogiSession();
  const sessionErrorCtx = useSessionError();
  const shogiErrorCtx = useShogiError();
  const shogiStatusCtx = useShogiStatus();
  const systemErrorCtx = useSystemError();


  const socket = useRef<WebSocket | null>(null);

  const createNewConnection = useCallback(() => {
    socket.current = new WebSocket(BE_URL);
    setupWsEvents(
      socket.current,
      setStatus,
      {
        sessionCtx, sessionErrorCtx,
        shogiErrorCtx, shogiStatusCtx,
        systemErrorCtx
      }
    );
  }, [sessionCtx, sessionErrorCtx, shogiErrorCtx, shogiStatusCtx, systemErrorCtx]);


  useEffect(() => {
    const connect = () => createNewConnection();
    connect();

    const currentSocket = socket.current;
    return () => {
      currentSocket?.close();
      socket.current = null;
    }
  }, [createNewConnection]);


  const value = useMemo(() => ({
    createNewConnection
  }), [createNewConnection]);


  return (
    <socketCtx.Provider value={value}>
      {children}
    </socketCtx.Provider>
  )
}
