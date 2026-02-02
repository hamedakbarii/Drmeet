"use client";

interface CoolDownTimerUIProps {
  secondsLeft: number;
}

export const CoolDownTimerUI = ({ secondsLeft }: CoolDownTimerUIProps) => {
  if (secondsLeft <= 0) return null;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <span>
      {minutes}:{seconds.toString().padStart(2, "0")}
    </span>
  );
};
