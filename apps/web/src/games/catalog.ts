export const gamesEnabled =
  import.meta.env.VITE_ENABLE_MINIGAMES === "true" ||
  (import.meta.env.DEV && import.meta.env.VITE_ENABLE_MINIGAMES !== "false");

export const games = [
  { slug: "2048", title: "2048", hint: "滑动方块，把相同的数字合成 2048。" },
  { slug: "snake", title: "贪吃蛇", hint: "转弯吃果子，别撞上墙壁和自己。" },
  {
    slug: "memory",
    title: "记忆翻牌",
    hint: "每次翻两张，找齐八对相同的图案。",
  },
  {
    slug: "tic-tac-toe",
    title: "三子棋",
    hint: "两人轮流落子，先连成一线的一方获胜。",
  },
] as const;

export type Game = (typeof games)[number];
