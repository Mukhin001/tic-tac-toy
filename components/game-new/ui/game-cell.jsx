import clsx from "clsx";
import { GameSymbol } from "./game-symbol";

export const GameCell = ({ onClick, isWinner, disabled, symbol }) => {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      type="button"
      className={clsx(
        "border border-slate-200 flex items-center justify-center",
        isWinner && "bg-orange-600/10",
      )}
    >
      {symbol && <GameSymbol symbol={symbol} className="w-5 h-5" />}
    </button>
  );
};
