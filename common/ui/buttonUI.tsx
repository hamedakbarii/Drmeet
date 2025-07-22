"use client";

import { Button, ButtonProps, CircularProgress } from "@mui/material";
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
      sx={loading ? { background: "#a8a8a8 !important" } : {}}
      className={`!flex !gap-x-0 ${
        variant === "contained" ? "!text-white" : ""
      } `}
      ref={ref}
      {...props}
      classes={{ startIcon: "!mx-0 !ml-1" }}
    >
      {children}
      {loading && (
        <CircularProgress sx={{ color: "#fff" }} size={20} className="mr-3" />
      )}
    </Button>
  );
};
