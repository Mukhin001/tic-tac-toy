import Image from "next/image";
import logoSrc from "./tic_tac_toe_logo.svg";
import { ArrowDownIcon } from "./arrow-down-icon";
import { Profile } from "../profile";
import { UiButton } from "../uikit/ui-button";

export const Header = () => {
  return (
    <header className="flex h-24 items-center px-8 bg-white shadow-lg">
      <Image src={logoSrc} alt="logo" className="w-[40px]" />
      <span className="text-[40px]">Online</span>
      <div className="w-[3px] h-[35px] bg-slate-200 mx-6"></div>
      <UiButton className="w-44" variant="primary" size="lg">
        Играть
      </UiButton>
      <button className="ml-auto flex items-center gap-2 text-start text-teal-600">
        <Profile name={"Igorek"} rating={1080} />
        <ArrowDownIcon />
      </button>
    </header>
  );
};
