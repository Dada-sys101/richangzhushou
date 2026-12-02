<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from "vue";
import {
  boardSize,
  canTurn,
  createSnake,
  stepSnake,
  validSnake,
  type Direction,
} from "./snake";
import { useGameSave } from "./useGameSave";

const controls = [
  { direction: "up", key: "ArrowUp", label: "向上", icon: "↑" },
  { direction: "left", key: "ArrowLeft", label: "向左", icon: "←" },
  { direction: "down", key: "ArrowDown", label: "向下", icon: "↓" },
  { direction: "right", key: "ArrowRight", label: "向右", icon: "→" },
] as const;
const { state, saveUnavailable } = useGameSave(
  "snake",
  createSnake,
  validSnake,
);
const running = ref(false);
let timer: number | undefined;
let nextTurn: Direction | null = null;
const status = computed(() => {
  if (state.value.status === "lost") return "游戏结束";
  if (state.value.status === "won") return "占满棋盘，你赢了！";
  return running.value ? "进行中" : "已暂停";
});

function pause() {
  window.clearInterval(timer);
  timer = undefined;
  running.value = false;
  nextTurn = null;
}

function start() {
  if (running.value || state.value.status !== "playing") return;
  running.value = true;
  timer = window.setInterval(() => {
    state.value = stepSnake(state.value, nextTurn ?? state.value.direction);
    nextTurn = null;
    if (state.value.status !== "playing") pause();
  }, 270);
}

function restart() {
  pause();
  state.value = createSnake();
  start();
}

function turn(direction: Direction) {
  if (
    running.value &&
    nextTurn === null &&
    canTurn(state.value.direction, direction)
  )
    nextTurn = direction;
}

function onKey(event: KeyboardEvent) {
  if (
    !running.value ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    (event.target instanceof HTMLElement &&
      event.target.closest('input, textarea, select, [contenteditable="true"]'))
  )
    return;
  const control = controls.find((item) => item.key === event.key);
  if (control) {
    event.preventDefault();
    turn(control.direction);
  }
}

function onVisibility() {
  if (document.hidden) pause();
}

onMounted(() => {
  window.addEventListener("keydown", onKey);
  window.addEventListener("blur", pause);
  document.addEventListener("visibilitychange", onVisibility);
});
onBeforeUnmount(() => {
  pause();
  window.removeEventListener("keydown", onKey);
  window.removeEventListener("blur", pause);
  document.removeEventListener("visibilitychange", onVisibility);
});

function position(cell: number) {
  return {
    gridColumn: (cell % boardSize) + 1,
    gridRow: Math.floor(cell / boardSize) + 1,
  };
}
</script>

<template>
  <section class="game-panel" aria-label="贪吃蛇对局">
    <div class="game-toolbar">
      <strong class="game-stat">得分 {{ state.body.length - 3 }}</strong>
      <div class="snake-actions">
        <button
          v-if="state.status === 'playing'"
          type="button"
          class="game-reset"
          @click="running ? pause() : start()"
        >
          {{ running ? "暂停" : "开始" }}
        </button>
        <button type="button" class="game-reset" @click="restart">
          重新开始
        </button>
      </div>
    </div>
    <p class="game-status" role="status">{{ status }}</p>
    <div class="game-board-wrap">
      <div
        class="snake-board"
        :style="{ '--board-size': boardSize }"
        role="img"
        aria-label="贪吃蛇棋盘"
      >
        <span
          v-for="(cell, i) in state.body"
          :key="cell"
          :class="['snake-segment', { 'snake-head': i === 0 }]"
          :style="position(cell)"
        ></span>
        <span
          v-if="state.food !== null"
          class="snake-food"
          :style="position(state.food)"
        ></span>
      </div>
    </div>
    <div class="snake-pad" role="group" aria-label="控制方向">
      <button
        v-for="control in controls"
        :key="control.direction"
        type="button"
        :class="`snake-${control.direction}`"
        :aria-label="control.label"
        :disabled="!running"
        @click="turn(control.direction)"
      >
        {{ control.icon }}
      </button>
    </div>
    <p class="game-hint">
      用方向键或屏幕按钮转弯，吃到一个果子得一分。避开墙壁和蛇身。
    </p>
    <p v-if="saveUnavailable" class="game-hint" role="status">
      当前无法保存进度，可以继续游戏。
    </p>
  </section>
</template>

<style scoped>
.snake-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.snake-board {
  --gridline: rgb(55 106 74 / 12%);
  display: grid;
  grid-template: repeat(var(--board-size), 1fr) / repeat(
      var(--board-size),
      1fr
    );
  width: min(100%, 22rem);
  margin-inline: auto;
  aspect-ratio: 1;
  border: 3px solid #416452;
  border-radius: var(--ui-radius-sm);
  background-color: #eff7ee;
  background-image:
    linear-gradient(to right, var(--gridline) 1px, transparent 1px),
    linear-gradient(to bottom, var(--gridline) 1px, transparent 1px);
  background-size: calc(100% / var(--board-size)) calc(100% / var(--board-size));
}
.snake-segment {
  margin: 1px;
  border-radius: 22%;
  background: #3d8450;
}
.snake-head {
  background: #214f35;
}
.snake-food {
  margin: 13%;
  border-radius: 50%;
  background: #bd4436;
}
.snake-pad {
  display: grid;
  grid-template-areas: ". up ." "left down right";
  grid-template-columns: repeat(3, 48px);
  gap: 4px;
  width: max-content;
  margin-inline: auto;
}
.snake-up {
  grid-area: up;
}
.snake-down {
  grid-area: down;
}
.snake-left {
  grid-area: left;
}
.snake-right {
  grid-area: right;
}
.snake-pad button {
  height: 44px;
  border: 1px solid var(--ui-color-border-strong);
  border-radius: var(--ui-radius-sm);
  background: var(--ui-color-surface-muted);
  color: var(--ui-color-text);
  font-size: 1.25rem;
  touch-action: manipulation;
  cursor: pointer;
}
.snake-pad button:disabled {
  opacity: 0.55;
  cursor: default;
}
</style>
