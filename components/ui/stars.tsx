"use client";

import { useOptimistic, useTransition } from "react";
import toast from "react-hot-toast";

import { ICONS } from "@/constants/icons";

interface StarsProps {
  doctorId: number;
  defaultRate: number;
}

export const Stars = ({ doctorId, defaultRate }: StarsProps) => {
  const [currentRate, updateRate] = useOptimistic(
    defaultRate,
    (state, action: number) => action
  );
  const [isPending, startTransition] = useTransition();

  const handleRate = async (rate: number) => {
    try {
      startTransition(async () => {
        if (rate !== currentRate) updateRate(rate);
        else updateRate(0);

        // TODO: Make API Request
        return await new Promise((resolve) => {
          setTimeout(() => {
            toast.success("امتباز شما ثبت شد");
            resolve();
          }, 2000);
        });
      });
    } catch {
      toast.error("بعداٌ دوباره تلاش کنید");
    }
  };

  return Array.from({ length: 5 }).map((star, index) => {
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
