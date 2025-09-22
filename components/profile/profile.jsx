import Image from "next/image";
import avatarSrc from "./user_logo.svg";
import clsx from "clsx";

export const Profile = ({ className, name, rating, avatar = avatarSrc }) => {
  return (
    <div
      className={clsx(
        className,
        "flex items-center gap-2 text-start text-teal-600",
      )}
    >
      <Image
        src={avatar}
        alt="user-logo"
        className="w-12 h-12 rounded-[50%] border border-zinc-800 border-solid"
      />
      <div className="overflow-hidden">
        <div className=" text-lg leading-tight truncate">{name}</div>
        <div className="text-slate-400 text-xs leading-tight">
          Рейтинг: {rating}
        </div>
      </div>
    </div>
  );
};
