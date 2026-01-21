"use client";

import { useState } from "react";

import { DialogUI } from "../dialogUI";

import { OtpAuth } from "./otpAuth";
import { OtpAuthLogin } from "./otpAuthLogin";
import { OtpAuthRegister } from "./otpAuthRegister";

interface OtpAuthModalProps {
  onCompelete?: () => void;
  onClose: () => void;
}

export enum Steps {
  OtpAuth,
  OtpAuthLogin,
  OtpAuthRegister,
}

export const OtpAuthModal = ({ onCompelete, onClose }: OtpAuthModalProps) => {
  const [steps, setSteps] = useState(Steps.OtpAuth);
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleClose = () => {
    onClose();
  };

  const handleChangeStep = (step: Steps, phoneNumber: string) => {
    setSteps(step);
    setPhoneNumber(phoneNumber);
  };

  const renderForms = () => {
    switch (steps) {
      case Steps.OtpAuth:
        return (
          <OtpAuth onChangeStep={handleChangeStep} onClose={handleClose} />
        );
      case Steps.OtpAuthLogin:
        return (
          <OtpAuthLogin
            phoneNumber={phoneNumber}
            onChangeStep={setSteps}
            onClose={handleClose}
            onCompelete={onCompelete}
          />
        );
      case Steps.OtpAuthRegister:
        return (
          <OtpAuthRegister
            phoneNumber={phoneNumber}
            onChangeStep={setSteps}
            onClose={handleClose}
            onCompelete={onCompelete}
          />
        );
    }
  };

  return (
    <DialogUI open onClose={handleClose} title="احراز هویت" maxWidth="xs">
      {renderForms()}
    </DialogUI>
  );
};
