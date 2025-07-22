"use client";

import { useState } from "react";
import Grid from "@mui/material/Grid2";

import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { TooltipUI } from "@/common/ui/tooltipUI";

import { ICONS } from "@/constants/icons";

interface WalletChargeProps {
  isActive: boolean;
}

const preventDefaultBehavior = (
  e: React.MouseEvent<HTMLButtonElement | HTMLDivElement, MouseEvent>
) => {
  e.preventDefault();
  e.stopPropagation();
};

export const WalletChargeModal = ({ isActive }: WalletChargeProps) => {
  const [chargeValue, setChargeValue] = useState<number>(0);
  const [open, setOpen] = useState(false);

  const handleWalletCharge = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    preventDefaultBehavior(e);

    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setChargeValue(0);
  };

  return (
    <>
      <TooltipUI title="شارژ کردن کیف پول">
        <ButtonUI
          onClick={handleWalletCharge}
          className={cn(
            "!shadow-none !p-1.5 !rounded-md !m-0 !min-w-auto !bg-white !text-black !border !border-gray-400",
            isActive && "!border-gray-300"
          )}
        >
          <ICONS.Wallet />
        </ButtonUI>
      </TooltipUI>
      <DialogUI
        open={open}
        title="شارژ کیف پول"
        onClose={handleClose}
        maxWidth="xs"
      >
        <Grid container spacing={1}>
          <Grid className="flex flex-col w-4/6">
            <label htmlFor="chargeValue" className="mr-2">
              مبلغ
            </label>
            <input
              id="chargeValue"
              className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-primary"
              value={chargeValue.toLocaleString("en-US")}
              onChange={(e) => {
                const value = e.target.value.replaceAll(",", "");
                setChargeValue(+value);
              }}
            />
          </Grid>
          <Grid className="w-1/4 mt-auto mb-1">
            <ButtonUI className="!bg-primary hover:!bg-primary-dark !rounded-lg !text-base !px-5 !py-1.5 !ml-5">
              پرداخت
            </ButtonUI>
          </Grid>
        </Grid>
      </DialogUI>
    </>
  );
};
