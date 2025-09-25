import avatarSrc1 from "./avatars/boy_1.svg";
import avatarSrc2 from "./avatars/boy_2.svg";
import avatarSrc3 from "./avatars/man.svg";
import avatarSrc4 from "./avatars/woman.svg";

export const GAME_SYMBOLS = {
  zero: "zero",
  cross: "cross",
  triangle: "triangle",
  square: "square",
};

export const MOVE_ORDER = [
  GAME_SYMBOLS.cross,
  GAME_SYMBOLS.zero,
  GAME_SYMBOLS.triangle,
  GAME_SYMBOLS.square,
];

export const PLAYERS = [
  {
    id: 1,
    name: "MukhinOrg",
    rating: 1080,
    avatar: avatarSrc1,
    symbol: GAME_SYMBOLS.cross,
  },
  {
    id: 2,
    name: "MukhinOrgMukhinOrgMukhinOrg",
    rating: 1488,
    avatar: avatarSrc2,
    symbol: GAME_SYMBOLS.zero,
  },
  {
    id: 3,
    name: "MukhinOrg",
    rating: 80,
    avatar: avatarSrc3,
    symbol: GAME_SYMBOLS.triangle,
  },
  {
    id: 4,
    name: "MukhinOrg",
    rating: 100000080,
    avatar: avatarSrc4,
    symbol: GAME_SYMBOLS.square,
  },
];