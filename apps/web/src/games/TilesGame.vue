<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import {
  newTilesGame,
  slideTiles,
  tilesStatus,
  validTilesState,
  type SlideDirection,
} from "./tiles";
import { useGameSave } from "./useGameSave";

const { state, saveUnavailable } = useGameSave(
  "2048",
  newTilesGame,
  validTilesState,
);
const status = computed(() => tilesStatus(state.value.board));
const panel = ref<HTMLElement | null>(null);
const directions = [
  { direction: "left", key: "ArrowLeft", label: "向左", symbol: "←" },
  { direction: "up", key: "ArrowUp", label: "向上", symbol: "↑" },
  { direction: "down", key: "ArrowDown", label: "向下", symbol: "↓" },
  { direction: "right", key: "ArrowRight", label: "向右", symbol: "→" },
] as const;

function move(direction: SlideDirection) {
  state.value = slideTiles(state.value, direction);
}

function handleKey(event: KeyboardEvent) {
  if (
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.defaultPrevented
  )
    return;
  const target = event.target;
  if (
    target instanceof HTMLElement &&
    target !== document.body &&
    target !== document.documentElement &&
    !panel.value?.contains(target)
  )
    return;
  const control = directions.find(({ key }) => key === event.key);
  if (control && status.value === "playing") {
    event.preventDefault();
    move(control.direction);
  }
}

let start: { x: number; y: number; id: number } | null = null;
function startSwipe(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0 || status.value !== "playing")
    return;
  (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  start = { x: event.clientX, y: event.clientY, id: event.pointerId };
}
function endSwipe(event: PointerEvent) {
  if (!start || start.id !== event.pointerId) return;
  const dx = event.clientX - start.x;
  const dy = event.clientY - start.y;
  start = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
  if (Math.abs(dx) >= Math.abs(dy)) move(dx < 0 ? "left" : "right");
  else move(dy < 0 ? "up" : "down");
}
onMounted(() => window.addEventListener("keydown", handleKey));
onUnmounted(() => window.removeEventListener("keydown", handleKey));
</script>

<template>
  <section ref="panel" class="game-panel" aria-label="2048 对局">
    <div class="game-toolbar">
      <span class="game-stat"
        >得分 <strong>{{ state.score }}</strong></span
      >
      <button class="game-reset" type="button" @click="state = newTilesGame()">
        重新开始
      </button>
    </div>
    <div class="game-board-wrap">
      <div
        class="tiles-board"
        role="group"
        aria-label="四行四列棋盘"
        tabindex="0"
        @pointerdown="startSwipe"
        @pointerup="endSwipe"
        @lostpointercapture="start = null"
      >
        <span
          v-for="(tile, index) in state.board"
          :key="index"
          class="tile-cell"
          :data-tile="tile"
        >
          {{ tile || "" }}
        </span>
      </div>
    </div>
    <p v-if="status !== 'playing'" class="game-status" role="status">
      {{ status === "won" ? "你合出了 2048！" : "没有可移动的方块了。" }}
    </p>
    <div class="slide-controls" role="group" aria-label="移动方块">
      <button
        v-for="control in directions"
        :key="control.direction"
        type="button"
        :aria-label="control.label"
        :disabled="status !== 'playing'"
        @click="move(control.direction)"
      >
        {{ control.symbol }}
      </button>
    </div>
    <p class="game-hint">
      滑动棋盘或按方向键移动方块。相同数字相撞会合并，试着拼出 2048。
    </p>
    <p v-if="saveUnavailable" class="game-hint" role="status">
      当前无法保存进度，可以继续对局。
    </p>
  </section>
</template>

<style scoped>
.tiles-board {
  --tile-ink: #4d3426;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(4px, 1.2vw, 8px);
  padding: clamp(6px, 1.5vw, 10px);
  width: min(100%, 22rem);
  box-sizing: border-box;
  margin-inline: auto;
  background: #c7ae98;
  border-radius: var(--ui-radius-md);
  touch-action: none;
  user-select: none;
}
.tile-cell {
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: var(--ui-radius-sm);
  color: var(--tile-ink);
  background: #ddcbbc;
  font-size: clamp(18px, 5.5vw, 32px);
  line-height: 1;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
}
.tile-cell[data-tile="2"] {
  background: #fff7e9;
}
.tile-cell[data-tile="4"] {
  background: #ffe3b6;
}
.tile-cell[data-tile="8"] {
  background: #ffb87e;
}
.tile-cell[data-tile="16"] {
  background: #fc9863;
}
.tile-cell[data-tile="32"] {
  background: #a94833;
  color: white;
}
.tile-cell[data-tile="64"] {
  background: #833929;
  color: white;
}
.tile-cell[data-tile="128"],
.tile-cell[data-tile="256"] {
  background: #ffe086;
}
.tile-cell[data-tile="512"],
.tile-cell[data-tile="1024"] {
  background: #ffc144;
}
.tile-cell[data-tile="2048"] {
  background: #ffab21;
}
.slide-controls {
  display: flex;
  gap: 6px;
  justify-content: center;
}
.slide-controls button {
  width: clamp(44px, 13vw, 56px);
  min-height: 44px;
  border: 1px solid var(--ui-color-border-strong);
  border-radius: var(--ui-radius-sm);
  background: var(--ui-color-surface);
  color: var(--ui-color-text);
  font: inherit;
  font-size: 1.25rem;
  cursor: pointer;
}
.slide-controls button:active {
  background: var(--ui-color-surface-muted);
}
</style>
