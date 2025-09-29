import clsx from "clsx";
import { GameSymbol } from "./game-symbol";
import { memo } from "react";

export const GameCell = memo(
  ({ onClick, isWinner, disabled, symbol, index }) => {
    console.log("game cell");

    return (
      <button
        disabled={disabled}
        onClick={() => onClick(index)}
        type="button"
        className={clsx(
          "border border-slate-200 flex items-center justify-center",
          isWinner && "bg-orange-600/10",
        )}
      >
        {symbol && <GameSymbol symbol={symbol} className="w-5 h-5" />}
      </button>
    );
  },
);
