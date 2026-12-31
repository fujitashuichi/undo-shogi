"use client";

import React from "react";
import { ShogiErrorProvider } from "./gameStatus/contexts/ErrorProvider";
import { ShogiStatusProvider } from "./gameStatus/contexts/StatusProvider";
import { GameStatusProvider } from "./gameStatus/GameStatusProvider";
import { SessionProvider } from "./session/SessionProvider";
import { SystemProvider } from "./system/SystemProvider";

export function ShogiProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ShogiErrorProvider>
      <ShogiStatusProvider>
        <GameStatusProvider>
          <SessionProvider>
            <SystemProvider>
              {children}
            </SystemProvider>
          </SessionProvider>
        </GameStatusProvider>
      </ShogiStatusProvider>
    </ShogiErrorProvider>
  )
}
