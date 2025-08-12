import { Dialog, DialogContent, DialogProps, DialogTitle } from "@mui/material";

import { ButtonUI } from "./buttonUI";

import { ICONS } from "@/constants/icons";
import { cn } from "@/lib/cn";

interface DialogUIProps extends DialogProps {
  contentClassName?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const DialogUI = ({
  title,
  onClose,
  contentClassName,
  children,
  ...rest
}: DialogUIProps) => {
  const preventDefaultBehavior = (
    e: React.MouseEvent<HTMLButtonElement | HTMLDivElement, MouseEvent>
  ) => {
    e.preventDefault();
    e.stopPropagation();
  };

  if (!!title && !onClose)
    console.warn(
      "The DialogUI is being used in the wrong order.(If you wanna pass title prop you have to pass the onClose prop either)"
    );

  return (
    <Dialog
      {...rest}
      fullWidth
      onClose={onClose}
      onClick={preventDefaultBehavior}
    >
      {title ? (
        <DialogTitle className="!flex !justify-between !items-center border-b border-b-gray-200 !py-2.5">
          <p className="text-base">{title}</p>
          <ButtonUI
            onClick={onClose}
            className="!shadow-none !bg-transparent hover:!bg-gray-100 !min-w-fit !rounded-full !min-h-fit !p-1 !text-gray-400"
          >
            <ICONS.Close className="size-5 text-rose-500" />
          </ButtonUI>
        </DialogTitle>
      ) : null}
      <DialogContent className={cn("!py-2", contentClassName)}>
        {children}
      </DialogContent>
    </Dialog>
  );
};
