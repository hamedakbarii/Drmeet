"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { DialogUI } from "./dialogUI";
import { wait } from "@/lib/wait";
import { ICONS } from "@/constants/icons";

interface DoctorSettingsProps {
  onClose: () => void;
}

export const DoctorSettings = ({ onClose }: DoctorSettingsProps) => {
  const {
    control,
    formState: { isSubmitting, errors },
    handleSubmit,
    setValue,
  } = useForm({
    defaultValues: {
      shiftOrigin: 0,
    },
  });

  const [isLoading, setIsLoading] = useState(false);

  const getSettings = async () => {
    try {
      setIsLoading(true);

      // TODO: Make a API Request
      await wait(1000);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_SETTINGS", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
  };

  useEffect(() => {
    getSettings();
  }, []);

  return (
    <DialogUI open onClose={handleClose} title="تنظیمات">
      <div className="relative min-h-[400px] p-1.5">
        {isLoading ? (
          <ICONS.Loader className="absolute top-1/2 -translate-y-1/2 right-1/2 translate-x-1/2 animate-spin size-10" />
        ) : (
          "Doctor Settings"
        )}
      </div>
    </DialogUI>
  );
};
