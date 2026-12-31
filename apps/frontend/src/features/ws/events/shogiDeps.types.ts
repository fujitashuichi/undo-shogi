import { ShogiErrorCtx } from "@/features/shogi/gameStatus/contexts/ErrorCtx"
import { ShogiStatusCtx } from "@/features/shogi/gameStatus/contexts/StatusCtx"
import { SessionErrorCtx } from "@/features/shogi/session/contexts/ErrorCtx"
import { ShogiSessionCtx } from "@/features/shogi/session/contexts/sessionCtx"
import { SystemErrorCtx } from "@/features/shogi/system/contexts/errorCtx"

export type ShogiDeps = {
  sessionCtx: ShogiSessionCtx, sessionErrorCtx: SessionErrorCtx,
  shogiErrorCtx: ShogiErrorCtx, shogiStatusCtx: ShogiStatusCtx,
  systemErrorCtx: SystemErrorCtx
}
