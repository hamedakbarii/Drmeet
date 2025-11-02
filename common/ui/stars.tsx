"use client";

import { useOptimistic, useTransition } from "react";

import { cn } from "@/lib/cn";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { ICONS } from "@/constants/icons";

interface StarsProps {
  disabled?: boolean;
  readOnly?: boolean;
  value: number;
  className?: string;
  iconSize?: string | number;
  onChange?: (rate: number, signal: AbortSignal) => Promise<void> | void;
}

export const Stars = ({
  value,
  disabled,
  readOnly,
  className,
  iconSize = 18,
  onChange,
}: StarsProps) => {
  const [currentRate, updateRate] = useOptimistic(
    value,
    (state, action: number) => action
  );
  const [isPending, startTransition] = useTransition();

  const { onSubmit: handleRate } = useAbortableCall(
    async (rate: number, { signal }) => {
      startTransition(() => {
        const newRate = rate !== currentRate ? rate : 0;

        updateRate(newRate);

        startTransition(async () => {
          await onChange?.(newRate, signal);
        });
      });
    }
  );

  if (readOnly && onChange)
    console.warn(
      "When component is readOnly you can't have interactivity(if want to be interactive remove the readOnly prop) and vice versa."
    );

  return (
    <div className={cn("", className)}>
      {Array.from({ length: 5 }).map((_, index) => {
        const rate = index + 1;
        return (
          <button
            key={index}
            type="button"
            aria-label="rate-button"
            disabled={isPending || disabled}
            className={cn(
              "disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer text-gray-600/70 hover:text-gray-600",
              readOnly && "text-gray-600 cursor-default"
            )}
            onClick={() => {
              if (readOnly) return;
              handleRate(rate);
            }}
          >
            <input
              disabled={isPending || disabled}
              type="radio"
              name="rate"
              value={rate}
              className="hidden"
            />

            <ICONS.Star
              size={iconSize}
              fill={rate <= currentRate ? "#fff700" : "#FFFFFF"}
            />
          </button>
        );
      })}
    </div>
  );
};
