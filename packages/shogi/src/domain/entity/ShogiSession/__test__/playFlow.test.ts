import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ShogiSession } from '../ShogiSession.js';
import { ShogiError } from '../errors/ShogiError.js';


describe('ShogiSession 統合テスト（自然な操作フロー）', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  })
  afterEach(() => {
    vi.useRealTimers();
  })


  it('対局開始から、手番交代・タイマー連動までの流れ', () => {
    // 平手、持ち時間: 10分
    const session = ShogiSession.init.hirate({
      remainingSeconds: {
        Sente: 10 * 60,
        Gote: 10 * 60
      }
    });

    session.start();

    // 3秒経過（先手）
    vi.advanceTimersByTime(3000);
    expect(session.status.remainingSeconds.Sente).toBe(597);

    // 先手: 7六歩（成らない：false）
    session.movePiece({ file: 7, rank: 7 }, { file: 7, rank: 6 }, false);

    // さらに2秒経過
    vi.advanceTimersByTime(2000);
    expect(session.status.remainingSeconds.Sente).toBe(597);
    expect(session.status.remainingSeconds.Gote).toBe(598);
  });


  it('駒を指した後に「待った」をした際、盤面とタイマーが完全に巻き戻ること', () => {
    // 平手、持ち時間: 10分
    const session = ShogiSession.init.hirate({
      remainingSeconds: {
        Sente: 10 * 60,
        Gote: 10 * 60
      }
    });

    session.start();

    // 先手: 2六歩
    session.movePiece({ file: 2, rank: 7 }, { file: 2, rank: 6 }, false);

    // 後手: 4秒経過
    vi.advanceTimersByTime(4000);
    expect(session.status.remainingSeconds.Gote).toBe(596);

    session.undo();

    // 盤面が初期状態（履歴が1つ）に戻っているか
    expect(session.status.history).toHaveLength(1);

    // 手番が先手に戻り、後手のタイマーが巻き戻って止まっているか
    vi.advanceTimersByTime(2000);
    expect(session.status.remainingSeconds.Gote).toBe(600);
    expect(session.status.remainingSeconds.Sente).toBe(598);
  });


  it('無効な移動操作が行われた場合、ShogiErrorHandlerを通じて適切に処理されること', () => {
    // 平手、持ち時間: 10分
    const session = ShogiSession.init.hirate({
      remainingSeconds: {
        Sente: 10 * 60,
        Gote: 10 * 60
      }
    });

    session.start();

    // 不正手エラーを伝播する
    expect(() => {
      session.movePiece({ file: 2, rank: 7 }, { file: 1, rank: 1 }, false);
    }).toThrow(ShogiError);
  });

  it("初手はundoできない", () => {
    const session = ShogiSession.init.bishopHandicap({
      remainingSeconds: {
        Sente: 10 * 60,
        Gote: 30 * 60
      }
    });

    expect(
      () => session.undo()
    ).toThrow(
      expect.objectContaining({
        name: "ShogiError",
        errorName: "INVALID_UNDO"
      })
    );
  });
});
