"use client";

import { toPersianDigits } from "@/lib/dateTimeHelper";
import { useEffect, useState } from "react";

interface CoolDownTimerUIProps {
  secondsLeft: number;
}

export const CoolDownTimerUI = ({ secondsLeft }: CoolDownTimerUIProps) => {
  const [remainingSeconds, setRemainingSeconds] = useState(secondsLeft);

  if (secondsLeft <= 0) return null;

  useEffect(() => {
    const tick = () => {
      const remaining = remainingSeconds;
      if (remaining <= 0) return setRemainingSeconds(0);
      return setRemainingSeconds((prev) => prev - 1);
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  return (
    <span>
      {toPersianDigits(minutes)}:
      {toPersianDigits(seconds.toString().padStart(2, "0"))}
    </span>
  );
};
