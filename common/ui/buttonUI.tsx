"use client";

import { ICONS } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { Button, ButtonProps } from "@mui/material";
import { FC } from "react";

interface IBtnUiKitProps extends ButtonProps {
  children: React.ReactNode | string;
  loading?: boolean;
}
export const ButtonUI: FC<IBtnUiKitProps> = ({
  children,
  loading,
  variant,
  ref,
  ...props
}) => {
  return (
    <Button
      variant={variant || "contained"}
      size="small"
      disabled={loading}
      className={cn(
        "!flex !gap-x-0",
        variant === "contained" && "!text-white !bg-primary",
        (loading || props.disabled) && "!bg-gray-300",
      )}
      ref={ref}
      {...props}
      classes={{ startIcon: "!mx-0 !ml-1" }}
    >
      {loading ? <ICONS.Loader className="size-5 animate-spin" /> : children}
    </Button>
  );
};
