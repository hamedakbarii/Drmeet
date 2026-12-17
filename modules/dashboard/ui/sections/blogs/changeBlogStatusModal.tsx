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

export const BLOG_STATUS_LABELS: Record<string, string> = {
  "0": "در انتظار تایید",
  "1": "تایید شده",
  "2": "رد شده",
};

interface ChangeBlogStatusModalProps {
  currentStatus: string | number | null | undefined;
  disabled?: boolean;
  onSubmit: (status: string) => Promise<void> | void;
  onClose: () => void;
}

export const ChangeBlogStatusModal = ({
  currentStatus,
  disabled,
  onSubmit,
  onClose,
}: ChangeBlogStatusModalProps) => {
  const [status, setStatus] = useState(
    currentStatus !== null && currentStatus !== undefined
      ? String(currentStatus)
      : "0",
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    onSubmit(status);
  };

  return (
    <DialogUI open title="تغییر وضعیت" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <FormControl>
          <RadioGroup
            className="!flex !flex-row !gap-2"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {Object.entries(BLOG_STATUS_LABELS).map(([value, label]) => (
              <FormControlLabel
                key={value}
                value={value}
                checked={value === status}
                control={<Radio />}
                label={label}
              />
            ))}
          </RadioGroup>
        </FormControl>
        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
          <SubmitButtons
            loading={disabled}
            disabled={disabled}
            onCancel={onClose}
          />
        </div>
      </form>
    </DialogUI>
  );
};
