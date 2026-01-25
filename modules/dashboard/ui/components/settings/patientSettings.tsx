"use client";

import { DialogUI } from "@/common/ui/dialogUI";

interface PatientSettingsProps {
  onClose: () => void;
}

export const PatientSettings = ({ onClose }: PatientSettingsProps) => {
  const handleClose = () => {
    onClose();
  };

  return (
    <DialogUI open onClose={handleClose} title="تنظیمات">
      Patient Settings
    </DialogUI>
  );
};
