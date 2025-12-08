"use client";

import { DialogUI } from "@/common/ui/dialogUI";

interface DoctorSettingsProps {
  onClose: () => void;
}

export const DoctorSettings = ({ onClose }: DoctorSettingsProps) => {
  const handleClose = () => {
    onClose();
  };

  return (
    <DialogUI open onClose={handleClose} title="تنظیمات">
      Doctor Settings
    </DialogUI>
  );
};
