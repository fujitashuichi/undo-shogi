import type { ShogiPosition } from "@packages/shogi";

export const toLogicPosition = (shogiPosition: ShogiPosition) => {
  return {
    x: 9 - shogiPosition.file,
    y: shogiPosition.rank - 1
  }
}
