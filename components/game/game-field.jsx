import clsx from "clsx";
import { CircleIcon } from "./icons/circle-icon";
import { CrossIcon } from "./icons/cross-icon";
import { UiButton } from "../uikit/ui-button";

const cells = new Array(19 * 19).fill(null);

export const GameField = ({ className }) => {
  return (
    <div
      className={clsx(
        className,
        "bg-white rounded-2xl shadow-md px-8 pt-5 pb-7",
      )}
    >
      <div className="flex gap-3 items-center">
        <div className="mr-auto">
          <div className="flex gap-1 items-center text-xl leading-tight">
            Ход: <CircleIcon className="w-5 h-5" />
          </div>
          <div className="flex gap-1 items-center text-xs leading-tight text-slate-400">
            Следующий: <CrossIcon />
          </div>
        </div>
        <UiButton size="md" variant="primary">
          Ничья
        </UiButton>
        <UiButton size="md" variant="outline">
          Сдаться
        </UiButton>
      </div>
      <div className="grid grid-cols-[repeat(19,_30px)] grid-rows-[repeat(19,_30px)] mt-3">
        {cells.map((_, i) => (
          <button
            type="button"
            key={i}
            className="border border-slate-200 flex items-center justify-center"
          ></button>
        ))}
      </div>
    </div>
  );
};
