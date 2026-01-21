"use client";

import { useCallback, useEffect, useState } from "react";

interface UseCooldownOptions {
  storageKey: string;
  durationMs: number;
}

export const useCooldown = ({ storageKey, durationMs }: UseCooldownOptions) => {
  const [secondsLeft, setSecondsLeft] = useState(0);

  const startCooldown = useCallback(() => {
    const expiresAt = Date.now() + durationMs;
    localStorage.setItem(storageKey, expiresAt.toString());
    setSecondsLeft(Math.ceil(durationMs / 1000));
  }, [durationMs, storageKey]);

  useEffect(() => {
    const expiresAt = Number(localStorage.getItem(storageKey));
    if (!expiresAt) return;

    const tick = () => {
      const diff = Math.max(Math.floor((expiresAt - Date.now()) / 1000), 0);

      setSecondsLeft(diff);

      if (diff === 0) {
        localStorage.removeItem(storageKey);
      }
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [storageKey]);

  return {
    secondsLeft,
    isCoolingDown: secondsLeft > 0,
    startCooldown,
  };
};
