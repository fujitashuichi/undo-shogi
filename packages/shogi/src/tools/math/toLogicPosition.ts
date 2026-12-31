import type { ShogiPosition } from "#/schemas/primitive/algebraic.js"

export const toLogicPosition = (shogiPosition: ShogiPosition) => {
  return {
    x: 9 - shogiPosition.file,
    y: shogiPosition.rank - 1
  }
}
