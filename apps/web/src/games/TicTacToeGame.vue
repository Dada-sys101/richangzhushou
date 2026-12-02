<script setup lang="ts">
import { computed } from "vue";
import { useGameSave } from "./useGameSave";

type Mark = "X" | "O";
type Board = (Mark | null)[];

const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

function emptyBoard(): Board {
  return Array(9).fill(null);
}

function markForMove(index: number): Mark {
  return index % 2 === 0 ? "X" : "O";
}

function winningLines(board: Board) {
  return lines.filter(
    ([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c],
  );
}

// Replaying a saved game also rejects duplicate moves and moves after a win.
function validMoves(value: unknown): value is number[] {
  if (!Array.isArray(value) || value.length > 9) return false;
  const board = emptyBoard();
  for (const [index, cell] of value.entries()) {
    if (
      !Number.isInteger(cell) ||
      cell < 0 ||
      cell > 8 ||
      board[cell] ||
      winningLines(board).length
    )
      return false;
    board[cell] = markForMove(index);
  }
  return true;
}

const { state: moves, saveUnavailable } = useGameSave<number[]>(
  "tic-tac-toe",
  () => [],
  validMoves,
);
const board = computed(() => {
  const cells = emptyBoard();
  moves.value.forEach((cell, index) => {
    cells[cell] = markForMove(index);
  });
  return cells;
});
const winningCells = computed(
  () => new Set<number>(winningLines(board.value).flat()),
);
const finished = computed(
  () => winningCells.value.size > 0 || moves.value.length === 9,
);
const status = computed(() => {
  if (winningCells.value.size)
    return `${markForMove(moves.value.length - 1)} 方获胜`;
  if (finished.value) return "平局";
  return `轮到 ${markForMove(moves.value.length)} 方`;
});

function play(cell: number) {
  if (!finished.value && !board.value[cell])
    moves.value = [...moves.value, cell];
}
</script>

<template>
  <section class="game-panel" aria-label="三子棋对局">
    <div class="game-toolbar">
      <strong class="game-status" role="status">{{ status }}</strong>
      <button type="button" class="game-reset" @click="moves = []">
        重新开始
      </button>
    </div>
    <div class="game-board-wrap">
      <div class="ttt-board" role="group" aria-label="三行三列棋盘">
        <button
          v-for="(mark, cell) in board"
          :key="cell"
          type="button"
          class="ttt-cell"
          :class="{
            'ttt-cell-o': mark === 'O',
            'ttt-cell-win': winningCells.has(cell),
          }"
          :aria-label="`第 ${Math.floor(cell / 3) + 1} 行第 ${(cell % 3) + 1} 列，${mark || '空位'}`"
          :aria-disabled="finished || !!mark"
          @click="play(cell)"
        >
          {{ mark }}
        </button>
      </div>
    </div>
    <p class="game-hint">
      两人轮流落子，X 方先手。横、竖或斜向连成三子即可获胜。
    </p>
    <p v-if="saveUnavailable" class="game-hint" role="status">
      当前无法保存进度，可以继续对局。
    </p>
  </section>
</template>

<style scoped>
.ttt-board {
  display: grid;
  width: min(100%, 22rem);
  margin-inline: auto;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  background: var(--ui-color-border-strong);
  border: 4px solid var(--ui-color-border-strong);
  border-radius: var(--ui-radius-md);
  overflow: hidden;
}
.ttt-cell {
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: var(--ui-color-surface);
  color: var(--ui-color-primary-strong);
  font: 600 clamp(2rem, 9vw, 4rem) / 1 var(--ui-font-family);
  cursor: pointer;
  touch-action: manipulation;
}
.ttt-cell-o {
  color: var(--ui-color-info);
}
.ttt-cell[aria-disabled="true"] {
  cursor: default;
}
.ttt-cell:focus-visible {
  outline: 3px solid var(--ui-color-focus-ring);
  outline-offset: -4px;
}
.ttt-cell-win {
  background: var(--ui-color-success-soft);
  color: var(--ui-color-success);
  box-shadow: inset 0 -4px var(--ui-color-success);
}
</style>
