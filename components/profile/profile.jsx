import Image from "next/image";
import avatarSrc from "./user_logo.svg";
import clsx from "clsx";

export const Profile = ({ className }) => {
  return (
    <div
      className={clsx(
        className,
        "flex items-center gap-2 text-start text-teal-600",
      )}
    >
      <Image src={avatarSrc} alt="user-logo" />
      <div>
        <div className=" text-lg leading-tight">IvanovOrg</div>
        <div className="text-slate-400 text-xs leading-tight">
          Рейтинг: 2280
        </div>
      </div>
    </div>
  );
};
