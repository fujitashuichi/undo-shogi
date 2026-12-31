"use client";

import { SocketStatusProvider } from "@/features/contexts/ws/contexts/SocketStatusProvider";
import { SocketStatusView } from "../features/Components/ws/SocketStatusView";
import { ConnectButton } from "../features/Components/ws/ConnectButton";
import { ShogiErrorProvider } from "../features/contexts/gameStatus/contexts/ErrorProvider";
import { SocketProvider } from "@/features/contexts/ws/contexts/SocketProvider";
import { ShogiStatusProvider } from "@/features/contexts/gameStatus/contexts/StatusProvider";
import { SessionProvider } from "@/features/contexts/session/SessionProvider";
import { SystemErrorProvider } from "@/features/contexts/system/contexts/ErrorProvider";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <SystemErrorProvider>
        <ShogiErrorProvider>
          <ShogiStatusProvider>
            <SessionProvider>
              <SocketStatusProvider>
                <SocketProvider>
                  <SocketStatusView />
                  <ConnectButton />
                </SocketProvider>
              </SocketStatusProvider>
            </SessionProvider>
          </ShogiStatusProvider>
        </ShogiErrorProvider>
        </SystemErrorProvider>
      </main>
    </div>
  );
}
