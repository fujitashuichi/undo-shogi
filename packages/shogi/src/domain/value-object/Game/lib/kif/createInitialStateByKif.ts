import { GameState } from "../../../GameState/GameState.js";
import { getKifHeader } from "./getKifHeader.js";


const handicapMap: Record<string, () => GameState> = {
  飛車落ち() { return GameState.init.rookHandicap() },
  角落ち() { return GameState.init.bishopHandicap() },
  香落ち() { return GameState.init.lanceHandicap() },
  二枚落ち() { return GameState.init.twoPieceHandicap() },
  四枚落ち() { return GameState.init.fourPieceHandicap() },
  六枚落ち() { return GameState.init.sixPieceHandicap() },
  八枚落ち() { return GameState.init.eightPieceHandicap() },
  十枚落ち() { return GameState.init.tenPieceHandicap() }
}


export const createInitialStateByKif = (kif: string): GameState => {
  const kifHeader = getKifHeader(kif);
  const handicap = kifHeader["手合割"];

  if (!handicap || handicap === "平手") {
    return GameState.init.hirate();
  }

  if (handicap in handicapMap) {
    return handicapMap[handicap]!();
  }

  return GameState.init.hirate();
}
