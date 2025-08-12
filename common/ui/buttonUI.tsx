"use client";

import { ICONS } from "@/constants/icons";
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
      sx={loading ? { background: "#a8a8a8 !important", padding:"10px 0" } : {}}
      className={`!flex !gap-x-0 ${
        variant === "contained" ? "!text-white" : ""
      } `}
      ref={ref}
      {...props}
      classes={{ startIcon: "!mx-0 !ml-1" }}
    >
      {loading ? <ICONS.Loader className="size-[26px] animate-spin" /> : children}
    </Button>
  );
};
