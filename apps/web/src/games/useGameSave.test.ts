// @vitest-environment jsdom
import { createPinia, setActivePinia } from "pinia";
import { effectScope, nextTick } from "vue";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { useAuthStore } from "../stores/auth";
import { clearGameSaves, gameSaveKey } from "./saveStorage";
import { useGameSave } from "./useGameSave";

let scope = effectScope();
function loadCounter() {
  return scope.run(() =>
    useGameSave(
      "test",
      () => 0,
      (v): v is number => typeof v === "number",
    ),
  )!;
}
beforeEach(() => {
  localStorage.clear();
  setActivePinia(createPinia());
  scope = effectScope();
});
afterEach(() => {
  scope.stop();
  vi.restoreAllMocks();
});

it("resumes the active user's game and isolates saves across account changes and cleanup", async () => {
  const auth = useAuthStore();
  auth.offlineUserId = "a";
  const first = loadCounter();
  first.state.value = 9;
  await nextTick();
  expect(loadCounter().state.value).toBe(9);
  auth.offlineUserId = "a:other";
  expect(loadCounter().state.value).toBe(0);
  first.state.value = 12;
  await nextTick();
  expect(localStorage.getItem(gameSaveKey("a", "test"))).toBe("9");
  clearGameSaves("a");
  expect(localStorage.getItem(gameSaveKey("a", "test"))).toBeNull();
  expect(localStorage.getItem(gameSaveKey("a:other", "test"))).toBe("0");
});

it("starts a new game after a damaged save and remains playable without storage", async () => {
  useAuthStore().offlineUserId = "a";
  localStorage.setItem(gameSaveKey("a", "test"), "{");
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("Storage unavailable");
  });
  const game = loadCounter();
  expect(game.state.value).toBe(0);
  expect(game.saveUnavailable.value).toBe(true);
  game.state.value = 1;
  await nextTick();
  expect(game.state.value).toBe(1);
});
