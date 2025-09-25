import Link from "next/link";
import { ArrowLeftIcon } from "./icons/arrow-left-icon";

export const BackLink = () => {
  return (
    <Link
      href="#"
      className="-mb-0.5 flex items-center gap-2 text-xs text-teal-600 leading-tight"
    >
      <ArrowLeftIcon />
      На главную
    </Link>
  );
};
