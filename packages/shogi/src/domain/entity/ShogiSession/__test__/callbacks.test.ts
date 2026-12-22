import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ShogiSession } from "../ShogiSession.js";


describe("ShogiSession: callback関数の動作テスト", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  })
  afterEach(() => {
    vi.useRealTimers();
  })


  it("onTickは、カウントダウンの度に実行される", () => {
    const onTickMock = vi.fn();

    const session = ShogiSession.init.lanceHandicap({
      remainingSeconds: {
        Sente: 15 * 60,
        Gote: 30 * 60
      },
      onTick: (side, remaining) => {
        onTickMock();
      }
    });

    session.start();
    vi.advanceTimersByTime(2000);

    expect(onTickMock).toHaveBeenCalledTimes(2);
  });


  it("onTimeUpは、時間切れの際に実行される", () => {
    const onTickMock = vi.fn();

    const session = ShogiSession.init.lanceHandicap({
      remainingSeconds: {
        Sente: 3,
        Gote: 3
      },
      onTimeUp: (side) => {
        onTickMock();
      }
    });

    session.start();
    vi.advanceTimersByTime(3000);

    expect(onTickMock).toHaveBeenCalledTimes(1);
  });
});
