/**
 *
 * @param {{
 * width: 'md' | 'full',
 * className: string,
 * isOpen: boolean,
 * onClose: Function,
 * }} props
 * @returns
 * */

import clsx from "clsx";
import { createPortal } from "react-dom";

export const UiModal = ({
  width = "md",
  className,
  children,
  isOpen = false,
  onClose,
}) => {
  const handleClick = (e) => {
    const inModal = e.target.closest("[data-id=modal]");
    if (inModal) return;
    onClose();
  };

  if (!isOpen) return null;

  const modal = (
    <div
      onClick={handleClick}
      className={clsx(
        "fixed inset-0 bg-slate-900/60 backdrop-blur pt-10 pb-10 overflow-y-auto",
        className,
      )}
    >
      <div
        data-id="modal"
        className={clsx(
          "bg-white rounded-lg min-h-[320px] mx-auto relative",
          "flex flex-col",
          {
            md: "max-w-[640px] w-full",
            full: "mx-5",
          }[width],
        )}
      >
        <button
          onClick={onClose}
          type="button"
          className="
            w-8 h-8 rounded flex items-center 
            justify-center hover:text-white/70 
            transition-colors
            absolute top-0 left-[calc(100%+12px)]"
        >
          <CrossLightIcon className="w-10 h-10" />
        </button>
        {children}
      </div>
    </div>
  );

  return createPortal(modal, document.getElementById("modals"));
};

UiModal.UiModalHeader = ({ children, className }) => {
  return (
    <div className={clsx(className, "px-6 pt-6 pb-4 text-2xl")}>{children}</div>
  );
};

UiModal.UiModalBody = ({ children, className }) => {
  return <div className={clsx(className, "px-6")}>{children}</div>;
};

UiModal.UiModalFooter = ({ children, className }) => {
  return (
    <div className={clsx(className, "mt-auto p-6 flex gap-4 justify-end")}>
      {children}
    </div>
  );
};

const CrossLightIcon = ({ className }) => {
  return (
    <svg className={className} viewBox="0 0 32 32">
      <g id="Close_Sign">
        <path
          d="m26 11.5h-1.8l-4.726-4.808c.101-.333.171-.68.171-1.046.001-2.011-1.635-3.646-3.645-3.646s-3.646 1.635-3.646 3.646c0 .411.083.798.209 1.167l-4.607 4.687h-1.956c-2.206 0-4 1.794-4 4v10.5c0 2.206 1.794 4 4 4h20c2.206 0 4-1.794 4-4v-10.5c0-2.206-1.794-4-4-4zm-10-7.5c.907 0 1.646.738 1.646 1.646s-.739 1.645-1.646 1.645-1.646-.738-1.646-1.646.739-1.645 1.646-1.645zm-2.268 4.477c.624.501 1.407.814 2.268.814.901 0 1.717-.341 2.354-.886l3.042 3.095h-10.636zm14.268 17.523c0 1.103-.897 2-2 2h-20c-1.103 0-2-.897-2-2v-10.5c0-1.103.897-2 2-2h20c1.103 0 2 .897 2 2zm-15.447-11.374-2.593 2.593c-.391.391-.391 1.023 0 1.414l2.032 2.033-2.032 2.033c-.391.391-.391 1.023 0 1.414l2.594 2.594c.375.375 1.039.375 1.414 0l2.032-2.033 2.033 2.033s.674.707 1.414 0l2.593-2.593c.696-.761 0-1.414 0-1.414l-2.033-2.033 2.033-2.033c.391-.391.391-1.023 0-1.414l-2.594-2.594c-.375-.375-1.039-.375-1.414 0l-2.033 2.033-2.032-2.033c-.69-.686-1.414 0-1.414 0zm2.74 7.927-2.032 2.033-1.18-1.179 2.032-2.033c.391-.391.391-1.023 0-1.414l-2.032-2.033 1.179-1.178 2.032 2.033s.558.656 1.414 0l2.033-2.034 1.18 1.18-2.033 2.033c-.677.71 0 1.414 0 1.414l2.033 2.033-1.179 1.179-2.033-2.033c-.73-.73-1.414-.001-1.414-.001z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
};
