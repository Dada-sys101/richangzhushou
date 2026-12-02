<script setup lang="ts">
import SecondaryPageShell from "../components/SecondaryPageShell.vue";
import type { Game } from "../games/catalog";
import MemoryGame from "../games/MemoryGame.vue";
import SnakeGame from "../games/SnakeGame.vue";
import TicTacToeGame from "../games/TicTacToeGame.vue";
import TilesGame from "../games/TilesGame.vue";
import { useAuthStore } from "../stores/auth";

defineProps<{ game: Game }>();
const auth = useAuthStore();
const components = {
  "2048": TilesGame,
  snake: SnakeGame,
  memory: MemoryGame,
  "tic-tac-toe": TicTacToeGame,
};
</script>

<template>
  <SecondaryPageShell
    class="arcade-play"
    :title="game.title"
    title-id="game-title"
  >
    <component
      :is="components[game.slug]"
      v-if="auth.userId"
      :key="auth.userId + '/' + game.slug"
    />
  </SecondaryPageShell>
</template>

<style>
.arcade-play {
  max-width: 640px;
  margin-inline: auto;
  width: 100%;
}
.arcade-play .game-panel {
  min-width: 0;
  display: grid;
  gap: 14px;
  padding: clamp(14px, 3vw, 26px);
  background: var(--ui-color-surface);
  border: 1px solid var(--ui-color-border);
  border-radius: var(--ui-radius-lg);
}
.arcade-play .game-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}
.arcade-play .game-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  font-variant-numeric: tabular-nums;
}
.arcade-play .game-reset {
  min-height: 44px;
  padding: 6px 15px;
  border: 1px solid var(--ui-color-border-strong);
  border-radius: var(--ui-radius-sm);
  background: var(--ui-color-surface);
  color: var(--ui-color-text);
  font: inherit;
}
.arcade-play .game-board-wrap {
  width: min(100%, 420px);
  margin-inline: auto;
}
.arcade-play .game-hint,
.arcade-play .game-status {
  margin: 0;
}
.arcade-play .game-hint {
  color: var(--ui-color-text-muted);
  font-size: 0.9rem;
}
.arcade-play button {
  cursor: pointer;
}
.arcade-play button:focus-visible {
  outline: 3px solid var(--ui-color-focus-ring);
  outline-offset: 1px;
}
</style>
