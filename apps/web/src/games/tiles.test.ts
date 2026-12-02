import { describe, expect, it, vi } from "vitest";
import {
  newTilesGame,
  slideTiles,
  tilesStatus,
  validTilesState,
} from "./tiles";

describe("2048", () => {
  it("starts with two tiles in distinct cells", () => {
    const state = newTilesGame(() => 0);
    expect(state.board.filter(Boolean)).toEqual([2, 2]);
    expect(validTilesState(state)).toBe(true);
  });

  it("slides across gaps and merges each tile only once per turn", () => {
    const state = {
      board: [2, 2, 2, 2, 2, 0, 2, 4, 0, 0, 0, 0, 0, 0, 0, 0],
      score: 8,
    };
    const next = slideTiles(state, "left", () => 0.99);
    expect(next.board).toEqual([
      4, 4, 0, 0, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4,
    ]);
    expect(next.score).toBe(20);
    expect(state.board[0]).toBe(2);
  });

  it.each([
    ["right", [3, 7]],
    ["up", [0, 3]],
    ["down", [12, 15]],
  ] as const)("merges towards %s", (direction, cells) => {
    const state = {
      board: [2, 0, 0, 2, 2, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0],
      score: 0,
    };
    const next = slideTiles(state, direction, () => 0);
    expect(cells.map((cell) => next.board[cell])).toEqual([4, 4]);
    expect(next.score).toBe(8);
    expect(next.board.filter(Boolean)).toHaveLength(3);
  });

  it("keeps a blocked move unchanged without spawning a tile", () => {
    const state = {
      board: [2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      score: 0,
    };
    const random = vi.fn();
    expect(slideTiles(state, "left", random)).toBe(state);
    expect(random).not.toHaveBeenCalled();
  });

  it("ends on 2048 or when full with no adjacent matches", () => {
    const board = [2, 4, 2, 4, 4, 2, 4, 2, 2, 4, 2, 4, 4, 2, 4, 2];
    expect(tilesStatus(board)).toBe("lost");
    board[0] = 4;
    expect(tilesStatus(board)).toBe("playing");
    board[0] = 1024;
    board[1] = 1024;
    const won = slideTiles({ board, score: 0 }, "left", () => 0);
    expect(tilesStatus(won.board)).toBe("won");
    expect(slideTiles(won, "right")).toBe(won);
  });

  it("rejects broken board dimensions, numbers and scores in saved games", () => {
    const state = newTilesGame(() => 0);
    expect(validTilesState({ ...state, board: [2, 2] })).toBe(false);
    expect(validTilesState({ ...state, board: Array(16).fill(0) })).toBe(false);
    expect(validTilesState({ ...state, board: Array(16).fill(3) })).toBe(false);
    expect(validTilesState({ ...state, score: -4 })).toBe(false);
  });
});
