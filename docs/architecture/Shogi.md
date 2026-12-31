# shogi ドメインアーキテクチャ

## 基本構成

`packages/shogi/src/domain` の設計は、`entity` と `value-object` の2層で構成される。

### value-object

状態を持ち、操作に応じて新しい状態を作って返すイミュータブルな構造。

- `ShogiPiece`
- `Board`
- `Hands`
- `GameState`
- `Game`

### entity

一意性や副作用（タイマー、対局セッション状態）を持ち、`value-object` を利用する。

- `Timer`
- `ShogiSession`

## 全体依存図

```mermaid
flowchart TD
  subgraph entity["entity"]
    ShogiSession["ShogiSession (集約)"]
    Timer["Timer"]
  end

  subgraph value_object["value-object"]
    Game["Game"]
    GameState["GameState"]
    Board["Board"]
    Hands["Hands"]
    ShogiPiece["ShogiPiece / ShogiPieceNormal"]
  end

  ShogiSession --> Game
  ShogiSession --> Timer
  Game --> GameState
  GameState --> Board
  GameState --> Hands
  GameState --> ShogiPiece
  Board --> ShogiPiece
```

## GameState 内部構成（依存詳細）

```mermaid
flowchart TD
  subgraph Piece["ShogiPiece (value-object)"]
    direction TB
    subgraph pieceStates["states"]
      id
      side
      kind
      isPromoted
      motion
    end
    promote["promote"]
    disPromote["disPromote"]
    changeSide["changeSide"]

    promote --> pieceStates
    disPromote --> pieceStates
    changeSide --> pieceStates
  end

  subgraph Board["Board (value-object)"]
    squares
    movePiece_1["movePiece"]
    dropPiece_1["dropPiece"]

    movePiece_1 --> squares
    dropPiece_1 --> squares
  end

  subgraph Hands["Hands (value-object)"]
    pieceRecord
    addPiece["addPiece"]
    takePiece["takePiece"]
    allPieceKindsBySide["allPieceKindsBySide"]

    addPiece --> pieceRecord
    takePiece --> pieceRecord
    allPieceKindsBySide --> pieceRecord
  end

  subgraph GameState["GameState (value-object)"]
    subgraph gameStateStates["states"]
      direction RL
      currentSide
      checked
      checkMated
    end
    subgraph valueObjects["value-object"]
      Board
      Hands
      Piece

      Board --> Piece
    end
    movePiece_2["movePiece"]
    dropPiece_2["dropPiece"]

    movePiece_2 --> gameStateStates
    dropPiece_2 --> gameStateStates

    movePiece_2 & dropPiece_2 ---> Board & Hands
  end
```

## Game / ShogiSession 構成

```mermaid
flowchart TD
  subgraph Game["Game (value-object)"]
    subgraph gameStatus["status"]
      gameEndStatus
      history["history: GameState[]"]
    end
    gameMove["movePiece"]
    gameDrop["dropPiece"]
    gameUndo["undo"]

    gameMove & gameDrop & gameUndo --> gameStatus
  end

  subgraph Timer["Timer (entity)"]
    subgraph timerStates["states"]
      timerId
      remaining["_remaining"]
      timerCurrentSide["currentSide"]
      timerHistory["history"]
    end
    startTimer["startTimer"]
    stopTimer["stopTimer"]
    turnSide["turnSide"]
    restart["restart"]
    timerUndo["undo"]

    startTimer & stopTimer & turnSide & restart & timerUndo --> timerStates
  end

  subgraph ShogiSession["ShogiSession (entity)"]
    sessionStatus["get status"]
    sessionStart["start / stop"]
    sessionMove["movePiece / dropPiece"]
    sessionUndo["undo"]

    sessionStatus --> Game & Timer
    sessionStart --> Timer
    sessionMove --> Game & Timer
    sessionUndo --> Game & Timer
  end
```
