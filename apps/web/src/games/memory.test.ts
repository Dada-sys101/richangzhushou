import { describe, expect, it } from "vitest";

import { faces, flipCard, isMemoryRound, newMemoryRound } from "./memory";

function orderedRound() {
  return { ...newMemoryRound(), deck: faces.flatMap((_, id) => [id, id]) };
}

describe("记忆翻牌", () => {
  it("deals eight pairs and counts one turn per two distinct picks", () => {
    expect(isMemoryRound(newMemoryRound())).toBe(true);
    const first = flipCard(orderedRound(), 0);
    expect(first.turns).toBe(0);
    expect(flipCard(first, 0)).toBe(first);
    const wrong = flipCard(first, 3);
    expect(wrong.open).toEqual([0, 3]);
    expect(wrong.turns).toBe(1);
    expect(isMemoryRound(wrong)).toBe(true);
    expect(flipCard(wrong, 2)).toBe(wrong);
  });

  it("keeps matched pairs visible through the final move", () => {
    let round = orderedRound();
    for (let i = 0; i < round.deck.length; i += 2) {
      round = flipCard(flipCard(round, i), i + 1);
      expect(round.open).toEqual([]);
      expect(flipCard(round, i)).toBe(round);
    }
    expect(round.turns).toBe(8);
    expect(round.matched).toHaveLength(8);
    expect(isMemoryRound(round)).toBe(true);
  });

  it("rejects damaged decks and impossible saved picks", () => {
    const base = orderedRound();
    expect(isMemoryRound({ ...base, deck: Array(16).fill(1) })).toBe(false);
    expect(isMemoryRound({ ...base, open: [0, 1], turns: 1 })).toBe(false);
    expect(isMemoryRound({ ...base, open: [2], matched: [1], turns: 3 })).toBe(
      false,
    );
    expect(isMemoryRound({ ...base, open: [16] })).toBe(false);
    expect(isMemoryRound({ ...base, matched: [1, 1], turns: 2 })).toBe(false);
    expect(isMemoryRound({ ...base, turns: -1 })).toBe(false);
  });
});
