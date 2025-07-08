"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@mui/material";
import Grid from "@mui/material/Grid2";

import { cn } from "@/lib/cn";

import { ButtonUI } from "@/components/ui/buttonUI";
import { TextFieldUI } from "@/components/ui/textFieldUI";
import { TooltipUI } from "@/components/ui/TooltipUI";

import { ICONS } from "@/constants/icons";

interface WalletChargeProps {
  isActive: boolean;
}

const preveDefaultBehavior = (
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
    preveDefaultBehavior(e);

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
            "!shadow-none !p-1.5 !rounded-md !m-0 !min-w-auto !bg-transparent hover:!bg-gray-100 !text-black/80 hover:!text-black !border !border-gray-400",
            isActive && "!text-white/80 !border-white"
          )}
        >
          <ICONS.Wallet />
        </ButtonUI>
      </TooltipUI>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
        onClick={preveDefaultBehavior}
      >
        <DialogTitle className="!flex !justify-between !items-center border-b border-b-gray-200 !py-2.5">
          <p>شارژ کیف پول</p>
          <ButtonUI
            onClick={handleClose}
            className="!shadow-none !bg-transparent hover:!bg-gray-100 !min-w-fit !rounded-full !min-h-fit !p-1 !text-gray-400"
          >
            <ICONS.Close className="size-5 text-rose-500" />
          </ButtonUI>
        </DialogTitle>
        <DialogContent className="!py-2">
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
        </DialogContent>
      </Dialog>
    </>
  );
};
