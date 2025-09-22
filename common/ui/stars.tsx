"use client";

import { useOptimistic } from "react";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";

import { ICONS } from "@/constants/icons";

interface StarsProps {
  defaultRate: number;
  onUpdateRate: (rate: number, signal: AbortSignal) => Promise<void>;
}

export const Stars = ({ defaultRate, onUpdateRate }: StarsProps) => {
  const [currentRate, updateRate] = useOptimistic(
    defaultRate,
    (state, action: number) => action
  );

  const { isPending, onSubmit: handleRate } = useAbortableCall(
    async (rate: number, { signal }) => {
      if (rate !== currentRate) updateRate(rate);
      else updateRate(0);

      await onUpdateRate(rate, signal);
    }
  );

  return Array.from({ length: 5 }).map((_, index) => {
    const rate = index + 1;
    return (
      <button
        key={index}
        disabled={isPending}
        className="disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer text-gray-600/70 hover:text-gray-600"
      >
        <input
          disabled={isPending}
          type="radio"
          name="rate"
          value={rate}
          className="hidden"
        />

        <ICONS.Star
          size={18}
          fill={rate <= currentRate ? "#fff700" : "#FFFFFF"}
          onClick={() => handleRate(rate)}
        />
      </button>
    );
  });
};
