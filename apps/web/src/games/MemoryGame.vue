<script setup lang="ts">
import { computed, watch } from "vue";

import { faces, flipCard, isMemoryRound, newMemoryRound } from "./memory";
import { useGameSave } from "./useGameSave";

const { state, saveUnavailable } = useGameSave(
  "memory",
  newMemoryRound,
  isMemoryRound,
);
const status = computed(() => {
  if (state.value.matched.length === faces.length)
    return `全部配对成功！共用了 ${state.value.turns} 步。`;
  if (state.value.open.length === 2) return "这两张不同，记住它们的位置。";
  if (state.value.open.length === 1) return "再翻一张，找出相同的图案。";
  return "翻开两张牌，找出 8 对相同的图案。";
});

watch(
  () => state.value.open,
  (open, _, onCleanup) => {
    if (open.length !== 2) return;
    const timeout = window.setTimeout(() => {
      state.value = { ...state.value, open: [] };
    }, 1200);
    onCleanup(() => window.clearTimeout(timeout));
  },
  { immediate: true },
);

function isRevealed(index: number) {
  return (
    state.value.open.includes(index) ||
    state.value.matched.includes(state.value.deck[index]!)
  );
}

function cardLabel(index: number, face: number) {
  const position = `第 ${index + 1} 张牌`;
  if (!isRevealed(index)) return `${position}，未翻开`;
  const name = faces[face]!.name;
  return state.value.matched.includes(face)
    ? `${position}，${name}，已配对`
    : `${position}，${name}`;
}
</script>

<template>
  <section class="game-panel" aria-label="记忆翻牌对局">
    <div class="game-toolbar">
      <div class="game-stat">
        <span>已配对</span><strong>{{ state.matched.length }} / 8</strong>
      </div>
      <div class="game-stat">
        <span>步数</span><strong>{{ state.turns }}</strong>
      </div>
      <button
        class="game-reset"
        type="button"
        @click="state = newMemoryRound()"
      >
        重新开始
      </button>
    </div>
    <div class="game-board-wrap">
      <div class="memory-board" role="group" aria-label="四行四列翻牌区">
        <button
          v-for="(face, index) in state.deck"
          :key="index"
          class="memory-card"
          :class="{
            'is-revealed': isRevealed(index),
            'is-matched': state.matched.includes(face),
          }"
          type="button"
          :aria-label="cardLabel(index, face)"
          :aria-disabled="isRevealed(index) || state.open.length === 2"
          @click="state = flipCard(state, index)"
        >
          <template v-if="isRevealed(index)">
            <span class="memory-symbol" aria-hidden="true">{{
              faces[face]!.symbol
            }}</span>
            <small aria-hidden="true">{{ faces[face]!.name }}</small>
          </template>
          <span v-else class="memory-back" aria-hidden="true"></span>
        </button>
      </div>
    </div>
    <p class="game-status" role="status">{{ status }}</p>
    <p v-if="saveUnavailable" class="game-hint" role="status">
      当前无法保存进度，可以继续对局。
    </p>
  </section>
</template>

<style scoped>
.memory-board {
  width: min(100%, 22rem);
  margin-inline: auto;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(5px, 1.4vw, 9px);
}
.memory-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
  min-width: 0;
  padding: 0;
  border: 1px solid #38695d;
  border-radius: var(--ui-radius-sm);
  background: #29594d;
  color: #f6f3d9;
  font-family: inherit;
  cursor: pointer;
  touch-action: manipulation;
}
.memory-card::before {
  content: "";
  position: absolute;
  inset: 4px;
  border: 1px solid rgb(212 232 188 / 46%);
  border-radius: 4px;
  pointer-events: none;
}
.memory-back {
  width: 22%;
  aspect-ratio: 1;
  transform: rotate(45deg);
  border: 1px solid #c7ddab;
  display: grid;
  place-items: center;
}
.memory-back::after {
  content: "";
  width: 48%;
  aspect-ratio: 1;
  background: #c7ddab;
}
.memory-card.is-revealed {
  background: #fffbeb;
  color: #354a3d;
  border-color: #cdc9ae;
}
.memory-card.is-matched {
  background: #e0efdf;
  border-color: #9abca7;
  color: #26533d;
}
.memory-card.is-revealed::before {
  display: none;
}
.memory-card[aria-disabled="true"] {
  cursor: default;
}
.memory-card:focus-visible {
  outline: 3px solid var(--ui-color-focus-ring);
  outline-offset: 1px;
}
.memory-symbol {
  font:
    600 clamp(1.4rem, 6vw, 2.4rem)/1 Georgia,
    serif;
}
.memory-card small {
  font-size: 0.7rem;
  line-height: 1.5;
}
</style>
