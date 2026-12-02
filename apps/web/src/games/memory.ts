export const faces = [
  { name: "星星", symbol: "★" },
  { name: "太阳", symbol: "☀" },
  { name: "月亮", symbol: "☾" },
  { name: "音符", symbol: "♫" },
  { name: "红心", symbol: "♥" },
  { name: "梅花", symbol: "♣" },
  { name: "方块", symbol: "♦" },
  { name: "黑桃", symbol: "♠" },
] as const;

export interface MemoryRound {
  deck: number[];
  matched: number[];
  open: number[];
  turns: number;
}

export function newMemoryRound(): MemoryRound {
  const deck = faces.flatMap((_, index) => [index, index]);
  for (let end = deck.length - 1; end > 0; end--) {
    const pick = Math.floor(Math.random() * (end + 1));
    [deck[end], deck[pick]] = [deck[pick]!, deck[end]!];
  }
  return { deck, matched: [], open: [], turns: 0 };
}

function indices(value: unknown, limit: number): value is number[] {
  return (
    Array.isArray(value) &&
    value.every((n) => Number.isInteger(n) && n >= 0 && n < limit)
  );
}

export function isMemoryRound(value: unknown): value is MemoryRound {
  if (typeof value !== "object" || value === null) return false;
  const { deck, matched, open, turns } = value as Partial<MemoryRound>;
  return (
    indices(deck, faces.length) &&
    deck.length === faces.length * 2 &&
    faces.every((_, id) => deck.filter((card) => card === id).length === 2) &&
    indices(matched, faces.length) &&
    new Set(matched).size === matched.length &&
    indices(open, deck.length) &&
    open.length <= 2 &&
    new Set(open.map((index) => deck[index])).size === open.length &&
    open.every((index) => !matched.includes(deck[index]!)) &&
    typeof turns === "number" &&
    Number.isSafeInteger(turns) &&
    turns >= matched.length + Number(open.length === 2)
  );
}

export function flipCard(round: MemoryRound, index: number): MemoryRound {
  const face = round.deck[index];
  if (
    face === undefined ||
    round.matched.includes(face) ||
    round.open.includes(index) ||
    round.open.length === 2
  )
    return round;
  const first = round.open[0];
  if (first === undefined) return { ...round, open: [index] };
  const turns = round.turns + 1;
  if (round.deck[first] === face) {
    return { ...round, matched: [...round.matched, face], open: [], turns };
  }
  return { ...round, open: [first, index], turns };
}
