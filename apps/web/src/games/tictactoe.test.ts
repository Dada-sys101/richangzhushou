// @vitest-environment jsdom
import { mount } from "@vue/test-utils";
import { ref } from "vue";
import { beforeEach, describe, expect, it, vi } from "vitest";
import TicTacToeGame from "./TicTacToeGame.vue";

const storage = vi.hoisted(() => ({
  saved: null as unknown,
  unavailable: false,
}));
vi.mock("./useGameSave", () => ({
  useGameSave<T>(
    _slug: string,
    create: () => T,
    valid: (value: unknown) => value is T,
  ) {
    return {
      state: ref(valid(storage.saved) ? storage.saved : create()),
      saveUnavailable: ref(storage.unavailable),
    };
  },
}));

beforeEach(() => {
  storage.saved = null;
  storage.unavailable = false;
});

describe("同屏三子棋", () => {
  it("alternates turns, enforces occupied and terminal cells, highlights a winning row and restarts", async () => {
    const wrapper = mount(TicTacToeGame);
    const cells = wrapper.findAll(".ttt-cell");
    for (const cell of [0, 0, 3, 1, 4, 2, 8])
      await cells[cell]!.trigger("click");
    expect(wrapper.get(".game-status").text()).toBe("X 方获胜");
    expect(cells.map((cell) => cell.text())).toEqual([
      "X",
      "X",
      "X",
      "O",
      "O",
      "",
      "",
      "",
      "",
    ]);
    expect(wrapper.findAll(".ttt-cell-win")).toHaveLength(3);
    await wrapper.get(".game-reset").trigger("click");
    expect(wrapper.get(".game-status").text()).toBe("轮到 X 方");
    expect(cells.every((cell) => cell.text() === "")).toBe(true);
  });

  it("resumes a game one move from a draw", async () => {
    storage.saved = [0, 1, 2, 4, 3, 5, 7, 6];
    const wrapper = mount(TicTacToeGame);
    const cells = wrapper.findAll(".ttt-cell");
    await cells[8]!.trigger("click");
    expect(wrapper.get(".game-status").text()).toBe("平局");
    expect(
      cells.every((cell) => cell.attributes("aria-disabled") === "true"),
    ).toBe(true);
  });

  it.each([
    { moves: [0, 0] },
    { moves: [0, 1, 3, 5, 6, 7] },
    { moves: [9] },
    { moves: ["1"] },
  ])("discards invalid saved moves $moves", ({ moves }) => {
    storage.saved = moves;
    const wrapper = mount(TicTacToeGame);
    expect(
      wrapper.findAll(".ttt-cell").every((cell) => cell.text() === ""),
    ).toBe(true);
  });
});
