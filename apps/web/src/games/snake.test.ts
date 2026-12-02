// @vitest-environment jsdom
import { mount } from "@vue/test-utils";
import { createPinia } from "pinia";
import { nextTick } from "vue";
import { describe, expect, it, vi } from "vitest";
import { useAuthStore } from "../stores/auth";
import { gameSaveKey } from "./saveStorage";
import SnakeGame from "./SnakeGame.vue";
import {
  boardSize,
  createSnake,
  stepSnake,
  validSnake,
  type SnakeState,
} from "./snake";

const seed = (): SnakeState => ({
  body: [16, 15, 14],
  direction: "right",
  food: 17,
  status: "playing",
});

describe("贪吃蛇", () => {
  it("grows when eating and ignores the reverse direction", () => {
    const next = stepSnake(seed(), "left", () => 0);
    expect(next).toEqual({
      body: [17, 16, 15, 14],
      direction: "right",
      food: 0,
      status: "playing",
    });
    expect(validSnake(next)).toBe(true);
  });

  it("cannot wrap across a wall and stops on collision", () => {
    const atEdge = { ...seed(), body: [13, 12, 11] };
    const hit = stepSnake(atEdge, "right");
    expect(hit.status).toBe("lost");
    expect(stepSnake(hit, "down")).toBe(hit);
  });

  it("can enter the vacating tail but cannot enter any other body segment", () => {
    const bent = { ...seed(), body: [16, 15, 29, 30] };
    expect(stepSnake(bent, "down").body).toEqual([30, 16, 15, 29]);
    expect(
      stepSnake({ ...bent, body: [...bent.body, 31] }, "down").status,
    ).toBe("lost");
  });

  it("wins on occupying the entire board", () => {
    const path = Array.from({ length: boardSize * boardSize }, (_, index) => {
      const row = Math.floor(index / boardSize);
      const column = index % boardSize;
      return (
        row * boardSize + (row % 2 === 0 ? column : boardSize - 1 - column)
      );
    });
    const last: SnakeState = {
      direction: "left",
      body: path.slice(1),
      food: 0,
      status: "playing",
    };
    expect(validSnake(last)).toBe(true);
    const won = stepSnake(last, "left");
    expect(won.status).toBe("won");
    expect(won.food).toBeNull();
    expect(validSnake(won)).toBe(true);
  });

  it("rejects malformed saves, overlapping or disconnected cells, and a premature win", () => {
    for (const patch of [
      { body: [16, 15, 16] },
      { body: [16, 15, 11] },
      { food: 16 },
      { direction: "up" },
      { status: "won", food: null },
      { body: [15, 14, 13], direction: "right" },
    ])
      expect(validSnake({ ...seed(), ...patch })).toBe(false);
    expect(validSnake(null)).toBe(false);
    expect(validSnake(createSnake())).toBe(true);
  });

  it("restores paused, buffers at most one turn per step, and pauses on losing focus", async () => {
    vi.useFakeTimers();
    const pinia = createPinia();
    useAuthStore(pinia).offlineUserId = "snake-test";
    const key = gameSaveKey("snake-test", "snake");
    localStorage.setItem(key, JSON.stringify(seed()));
    const wrapper = mount(SnakeGame, { global: { plugins: [pinia] } });
    try {
      expect(wrapper.get(".game-status").text()).toBe("已暂停");
      await wrapper.get(".snake-actions button").trigger("click");
      for (const direction of ["ArrowDown", "ArrowLeft"]) {
        window.dispatchEvent(new KeyboardEvent("keydown", { key: direction }));
      }
      vi.advanceTimersByTime(270);
      await nextTick();
      const advanced: SnakeState = JSON.parse(localStorage.getItem(key)!);
      expect(advanced.body).toEqual([30, 16, 15]);
      await wrapper.get('[aria-label="向左"]').trigger("click");
      vi.advanceTimersByTime(270);
      await nextTick();
      expect(JSON.parse(localStorage.getItem(key)!).body).toEqual([29, 30, 16]);
      window.dispatchEvent(new Event("blur"));
      vi.advanceTimersByTime(2700);
      await nextTick();
      expect(wrapper.get(".game-status").text()).toBe("已暂停");
      expect(JSON.parse(localStorage.getItem(key)!).body).toEqual([29, 30, 16]);
    } finally {
      wrapper.unmount();
      localStorage.removeItem(key);
      vi.useRealTimers();
    }
  });
});
