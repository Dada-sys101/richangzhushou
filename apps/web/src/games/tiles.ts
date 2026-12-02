export type SlideDirection = "up" | "down" | "left" | "right";

export interface TilesState {
  board: number[];
  score: number;
}

export function validTilesState(value: unknown): value is TilesState {
  if (!value || typeof value !== "object") return false;
  const { board, score } = value as Partial<TilesState>;
  return (
    Array.isArray(board) &&
    board.length === 16 &&
    board.every(
      (tile) =>
        tile === 0 ||
        (Number.isInteger(tile) &&
          tile >= 2 &&
          tile <= 2048 &&
          (tile & (tile - 1)) === 0),
    ) &&
    board.filter(Boolean).length >= 2 &&
    typeof score === "number" &&
    Number.isSafeInteger(score) &&
    score >= 0 &&
    score % 4 === 0
  );
}

function spawnTile(board: number[], random: () => number) {
  const empty = board.flatMap((value, index) => (value === 0 ? [index] : []));
  const cell = empty[Math.floor(random() * empty.length)];
  if (cell !== undefined) board[cell] = random() < 0.9 ? 2 : 4;
}

export function newTilesGame(random = Math.random): TilesState {
  const board: number[] = Array(16).fill(0);
  spawnTile(board, random);
  spawnTile(board, random);
  return { board, score: 0 };
}

export function tilesStatus(board: number[]) {
  if (board.includes(2048)) return "won";
  const hasMove = board.some(
    (value, index) =>
      !value ||
      (index % 4 < 3 && board[index + 1] === value) ||
      board[index + 4] === value,
  );
  return hasMove ? "playing" : "lost";
}

// Traverse each line from the edge the tiles are sliding towards.
function lineIndices(line: number, direction: SlideDirection) {
  const offsets =
    direction === "right" || direction === "down" ? [3, 2, 1, 0] : [0, 1, 2, 3];
  const vertical = direction === "up" || direction === "down";
  return offsets.map((offset) =>
    vertical ? offset * 4 + line : line * 4 + offset,
  );
}

export function slideTiles(
  state: TilesState,
  direction: SlideDirection,
  random = Math.random,
): TilesState {
  if (tilesStatus(state.board) !== "playing") return state;
  const board = [...state.board];
  let score = state.score;
  for (let line = 0; line < 4; line++) {
    const indices = lineIndices(line, direction);
    const tiles = indices.map((i) => state.board[i] ?? 0).filter(Boolean);
    const merged: number[] = [];
    for (let i = 0; i < tiles.length; i++) {
      let tile = tiles[i]!;
      if (tile === tiles[i + 1]) {
        tile *= 2;
        score += tile;
        i++;
      }
      merged.push(tile);
    }
    indices.forEach((cell, i) => {
      board[cell] = merged[i] ?? 0;
    });
  }
  if (board.every((value, i) => value === state.board[i])) return state;
  spawnTile(board, random);
  return { board, score };
}
