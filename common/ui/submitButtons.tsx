import { cn } from "@/lib/cn";

import { ButtonUI } from "./buttonUI";

interface SubmitButtonsProps {
  loading?: boolean;
  disabled?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
  className?: string;
  onSubmit?: () => Promise<void> | void;
  onCancel?: () => Promise<void> | void;
}

export const SubmitButtons = ({
  loading,
  disabled,
  submitLabel = "ثبت",
  cancelLabel = "لغو",
  className,
  onCancel,
  onSubmit,
}: SubmitButtonsProps) => {
  return (
    <div
      className={cn(
        "bg-inherit flex items-center justify-center gap-2 py-2 size-full",
        className
      )}
    >
      <ButtonUI
        loading={loading}
        disabled={disabled}
        type="submit"
        color="secondary"
        className="!text-base !px-7 !py-1"
        onClick={onSubmit}
      >
        {submitLabel}
      </ButtonUI>
      <ButtonUI
        disabled={disabled || loading}
        color="error"
        onClick={onCancel}
        className="!text-base !px-7 !py-1"
      >
        {cancelLabel}
      </ButtonUI>
    </div>
  );
};
