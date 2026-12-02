export const boardSize = 14;
const cellCount = boardSize * boardSize;
const offsets = {
  up: [0, -1],
  right: [1, 0],
  down: [0, 1],
  left: [-1, 0],
} as const;
export type Direction = keyof typeof offsets;

export interface SnakeState {
  body: number[];
  direction: Direction;
  food: number | null;
  status: "playing" | "lost" | "won";
}

function adjacentCell(cell: number, direction: Direction) {
  const [dx, dy] = offsets[direction];
  const x = (cell % boardSize) + dx;
  const y = Math.floor(cell / boardSize) + dy;
  return x < 0 || y < 0 || x >= boardSize || y >= boardSize
    ? null
    : y * boardSize + x;
}

function spawnFood(body: number[], random: () => number): number | null {
  const occupied = new Set(body);
  const empty: number[] = [];
  for (let cell = 0; cell < cellCount; cell++) {
    if (!occupied.has(cell)) empty.push(cell);
  }
  return empty[Math.floor(random() * empty.length)] ?? null;
}

export function createSnake(random = Math.random): SnakeState {
  const head = Math.floor(boardSize / 2) * (boardSize + 1);
  const body = [head, head - 1, head - 2];
  return {
    body,
    direction: "right",
    food: spawnFood(body, random),
    status: "playing",
  };
}

export function canTurn(current: Direction, next: Direction) {
  const movingVertically = current === "up" || current === "down";
  const turningVertically = next === "up" || next === "down";
  return movingVertically !== turningVertically;
}

export function stepSnake(
  state: SnakeState,
  requested: Direction,
  random = Math.random,
): SnakeState {
  if (state.status !== "playing") return state;
  const direction = canTurn(state.direction, requested)
    ? requested
    : state.direction;
  const next = adjacentCell(state.body[0]!, direction);
  const growing = next !== null && next === state.food;
  const remaining = growing ? state.body : state.body.slice(0, -1);
  if (next === null || remaining.includes(next))
    return { ...state, status: "lost" };
  const body = [next, ...remaining];
  const food = growing ? spawnFood(body, random) : state.food;
  return { body, direction, food, status: food === null ? "won" : "playing" };
}

function validCell(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 0 &&
    value < cellCount
  );
}

export function validSnake(value: unknown): value is SnakeState {
  if (!value || typeof value !== "object") return false;
  const { body, direction, food, status } = value as Partial<SnakeState>;
  if (
    !Array.isArray(body) ||
    body.length < 3 ||
    body.length > cellCount ||
    !body.every(validCell) ||
    new Set(body).size !== body.length ||
    typeof direction !== "string" ||
    !Object.hasOwn(offsets, direction) ||
    adjacentCell(body[1]!, direction) !== body[0]
  )
    return false;
  for (let i = 1; i < body.length; i++) {
    const a = body[i - 1]!;
    const b = body[i]!;
    const distance =
      Math.abs((a % boardSize) - (b % boardSize)) +
      Math.abs(Math.floor(a / boardSize) - Math.floor(b / boardSize));
    if (distance !== 1) return false;
  }
  if (status === "won") return body.length === cellCount && food === null;
  return (
    (status === "playing" || status === "lost") &&
    validCell(food) &&
    !body.includes(food)
  );
}
