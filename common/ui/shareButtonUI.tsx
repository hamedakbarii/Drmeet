"use client";

import { ButtonHTMLAttributes, DetailedHTMLProps, useState } from "react";

import { ICONS } from "@/constants/icons";
import { DialogUI } from "./dialogUI";
import { ButtonUI } from "./buttonUI";
import { TooltipUI } from "./tooltipUI";

interface ShareButtonUIProps
  extends DetailedHTMLProps<
    ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  title: string;
  iconSize?: number;
}

export const ShareButtonUI = ({
  title,
  iconSize,
  ...props
}: ShareButtonUIProps) => {
  const [openShare, setOpenShare] = useState(false);
  const [coppied, setCoppied] = useState(false);

  const handleCopy = () => {
    setCoppied(true);
    navigator.clipboard.writeText(window.location.href);
    setTimeout(() => {
      setCoppied(false);
    }, 700);
  };

  return (
    <>
      <TooltipUI title="به اشتراک گذاشتن">
        <button
          {...props}
          type="button"
          onClick={() => setOpenShare(true)}
          className="cursor-pointer text-slate-700 disabled:text-slate-700/50 disabled:cursor-not-allowed"
        >
          <ICONS.Share size={iconSize} />
        </button>
      </TooltipUI>

      <DialogUI
        open={openShare}
        onClose={() => setOpenShare(false)}
        title={title}
        fullWidth
        maxWidth="xs"
      >
        <div className="relative border border-gray-200 rounded-lg">
          <input
            disabled
            defaultValue={window.location.href}
            className="w-full pl-12 px-2 py-2"
          />
          <TooltipUI title="کپی لینک">
            <ButtonUI
              onClick={handleCopy}
              className="!absolute left-5 top-1/2 -translate-1/2 !shadow-none !bg-transparent !min-w-fit !text-slate-700 !rounded-full !p-2 !m-0"
            >
              {coppied ? (
                <ICONS.CopyCheck className="size-5 cursor-pointer" />
              ) : (
                <ICONS.Copy className="size-5 cursor-pointer" />
              )}
            </ButtonUI>
          </TooltipUI>
        </div>
      </DialogUI>
    </>
  );
};
