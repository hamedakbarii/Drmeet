"use client";

import { useEffect, useState } from "react";

const OTP_EXPIRES_AT_KEY = "otp_expires_at";

export const CoolDownTimerUI = () => {
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  useEffect(() => {
    const expiresAt = Number(localStorage.getItem(OTP_EXPIRES_AT_KEY));
    if (!expiresAt) return;

    const tick = () => {
      const diff = Math.max(Math.floor((expiresAt - Date.now()) / 1000), 0);
      setSecondsLeft(diff);
    };

    tick(); // immediate sync
    const interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, []);

  if (secondsLeft <= 0) return null;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <span>
      {minutes}:{seconds.toString().padStart(2, "0")}
    </span>
  );
};
