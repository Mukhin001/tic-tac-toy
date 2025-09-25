import { GAME_SYMBOLS } from "../constants";
import { CircleIcon } from "./icons/circle-icon";
import { CrossIcon } from "./icons/cross-icon";
import { SquareIcon } from "./icons/square-icon";
import { TriangleIcon } from "./icons/triangle-icon";

export const GameSymbol = ({ symbol, className }) => {
  const Icon =
    {
      [GAME_SYMBOLS.cross]: CrossIcon,
      [GAME_SYMBOLS.zero]: CircleIcon,
      [GAME_SYMBOLS.triangle]: TriangleIcon,
      [GAME_SYMBOLS.square]: SquareIcon,
    }[symbol] ?? CircleIcon;

  return <Icon className={className} />;
};
