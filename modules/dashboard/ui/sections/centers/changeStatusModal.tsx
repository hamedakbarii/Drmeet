"use client";

import { useState } from "react";
import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";

import { DialogUI } from "@/common/ui/dialogUI";
import { SubmitButtons } from "@/common/ui/submitButtons";

import { CenterStatus, CenterStatusLabel } from "@/constants/enums";
import { useCentersCtx } from "../../context/centers";

interface ChangeStatusModalProps {
  disabled?: boolean;
  onSubmit: (values: {
    centerId: number;
    status: CenterStatus;
  }) => Promise<void> | void;
  onClose: () => void;
}

const statusOptions = Object.entries(CenterStatus)
  .filter(([_, v]) => typeof v === "number")
  .map(([_, v]) => ({
    label: CenterStatusLabel[v as CenterStatus],
    value: v as CenterStatus,
  }));

export const ChangeStatusModal = ({
  disabled,
  onSubmit,
  onClose,
}: ChangeStatusModalProps) => {
  const {
    states: { selectedCenter },
  } = useCentersCtx();
  const [status, setStatus] = useState(
    selectedCenter?.centerStatus ?? CenterStatus.Unknown
  );

  const handleClose = () => {
    onClose();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (!selectedCenter) return;
    onSubmit({ centerId: selectedCenter.id, status });
  };

  return (
    <DialogUI open title="تغییر وضعیت" onClose={handleClose}>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-wrap items-center gap-2">
          <FormControl>
            <RadioGroup
              className="!flex !flex-row !gap-2"
              onChange={(e, v) => setStatus(+v)}
            >
              {statusOptions?.map((s) => (
                <FormControlLabel
                  key={s.value}
                  value={s.value}
                  checked={s.value === status}
                  control={<Radio />}
                  label={s.label}
                />
              ))}
            </RadioGroup>
          </FormControl>
        </div>
        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
          <SubmitButtons
            loading={disabled}
            disabled={disabled}
            onCancel={handleClose}
          />
        </div>
      </form>
    </DialogUI>
  );
};
