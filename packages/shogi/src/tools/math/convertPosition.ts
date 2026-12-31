import type { Position, ShogiPosition } from "#/schemas/primitive/algebraic.js"

export const toLogicPosition = (shogiPosition: ShogiPosition) => {
  return {
    x: 9 - shogiPosition.file,
    y: shogiPosition.rank - 1
  }
}

export const toUIPosition = (position: Position) => {
  return {
    file: 9 - position.x,
    rank: position.y + 1
  }
}
