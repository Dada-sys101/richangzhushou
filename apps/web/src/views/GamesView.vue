<script setup lang="ts">
import AppIcon from "../components/AppIcon.vue";
import SecondaryPageShell from "../components/SecondaryPageShell.vue";
import type { Game } from "../games/catalog";

defineProps<{ games: readonly Game[] }>();

const coverTiles = {
  "2048": ["2", "4", "8", "16"],
  snake: [],
  memory: ["◆", "✿", "✿"],
  "tic-tac-toe": ["×", "", "○", "", "×", "", "○", "", "×"],
};
</script>

<template>
  <SecondaryPageShell title="百宝箱" title-id="games-title">
    <h2 class="shelf-title">小游戏</h2>
    <div class="game-shelf">
      <RouterLink
        v-for="game in games"
        :key="game.slug"
        class="game-card"
        :to="`/games/${game.slug}`"
      >
        <div :class="['cover', 'cover-' + game.slug]" aria-hidden="true">
          <div class="mini-board">
            <span v-for="(tile, index) in coverTiles[game.slug]" :key="index">{{
              tile
            }}</span>
          </div>
        </div>
        <div class="card-caption">
          <div>
            <strong>{{ game.title }}</strong>
            <p>{{ game.hint }}</p>
          </div>
          <AppIcon name="chevron-right" :size="18" />
        </div>
      </RouterLink>
    </div>
  </SecondaryPageShell>
</template>

<style scoped>
.shelf-title {
  margin: 0;
  font-size: 1.1rem;
}
.game-shelf {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.game-card {
  overflow: hidden;
  color: var(--ui-color-text);
  background: var(--ui-color-surface);
  border: 1px solid var(--ui-color-border);
  border-radius: var(--ui-radius-lg);
  text-decoration: none;
}
.game-card:hover {
  border-color: var(--ui-color-primary);
}
.game-card:focus-visible {
  outline: 3px solid var(--ui-color-focus-ring);
  outline-offset: 2px;
}
.card-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 15px;
}
.card-caption strong {
  font-size: 1.18rem;
}
.card-caption svg {
  flex: none;
  color: var(--ui-color-text-muted);
}
.card-caption p {
  margin: 4px 0 0;
  font-size: 0.88rem;
  color: var(--ui-color-text-muted);
}
.cover {
  height: 128px;
  overflow: hidden;
  display: grid;
  place-items: center;
}
.mini-board {
  display: grid;
  user-select: none;
}
.cover-2048 {
  background: #f5e7d3;
}
.cover-2048 .mini-board {
  grid-template-columns: repeat(2, 34px);
  gap: 4px;
  background: #a58566;
  padding: 5px;
  border-radius: 6px;
  transform: rotate(-7deg);
}
.cover-2048 span {
  display: grid;
  place-items: center;
  height: 34px;
  border-radius: 3px;
  background: #fff4d9;
  color: #63492e;
  font:
    bold 20px/1 Georgia,
    serif;
}
.cover-2048 span:nth-child(3) {
  background: #f8c88f;
}
.cover-2048 span:last-child {
  background: #ae592e;
  color: white;
}
.cover-snake {
  background-color: #dcebd2;
  background-image:
    linear-gradient(90deg, #cfe1c5 1px, transparent 1px),
    linear-gradient(#cfe1c5 1px, transparent 1px);
  background-size: 16px 16px;
}
.cover-snake .mini-board {
  width: 104px;
  height: 64px;
  position: relative;
}
.cover-snake .mini-board::before {
  content: "";
  position: absolute;
  width: 15px;
  height: 15px;
  border-radius: 4px;
  background: #3e7343;
  left: 0;
  top: 16px;
  box-shadow:
    16px 0 #3e7343,
    32px 0 #3e7343,
    32px 16px #3e7343,
    32px 32px #3e7343,
    48px 32px #3e7343,
    64px 32px #3e7343,
    64px 16px #254e30;
}
.cover-snake .mini-board::after {
  content: "";
  position: absolute;
  right: 6px;
  top: 4px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #b4523b;
}
.cover-memory {
  background: #daece8;
}
.cover-memory .mini-board {
  display: flex;
  align-items: center;
}
.cover-memory span {
  display: grid;
  place-items: center;
  width: 45px;
  height: 64px;
  border: 2px solid #397674;
  border-radius: 7px;
  background: #fffdf2;
  color: #286866;
  font-size: 28px;
  transform: rotate(-14deg);
}
.cover-memory span:nth-child(2) {
  margin-left: -14px;
  transform: translateY(-5px);
}
.cover-memory span:last-child {
  margin-left: -13px;
  transform: rotate(15deg);
  background: #397674;
  color: #fffdf2;
}
.cover-tic-tac-toe {
  background: #eae3fa;
}
.cover-tic-tac-toe .mini-board {
  grid-template-columns: repeat(3, 25px);
  gap: 2px;
  background: #a69ac4;
  transform: rotate(6deg);
}
.cover-tic-tac-toe span {
  display: grid;
  place-items: center;
  height: 25px;
  background: #eae3fa;
  color: #624787;
  font: bold 25px/1 sans-serif;
}
@media (min-width: 1100px) {
  .game-shelf {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
@media (max-width: 520px) {
  .game-shelf {
    gap: 10px;
  }
  .card-caption {
    padding: 11px;
    align-items: start;
  }
  .card-caption svg {
    display: none;
  }
  .cover {
    height: 96px;
  }
}
</style>
