interface SubmitButtonsProps {
  loading?: boolean;
  disabled?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
  onSubmit?: () => Promise<void> | void;
  onCancel?: () => Promise<void> | void;
}

// TODO: Complete the component
export const SubmitButtons = ({
  loading,
  disabled,
  submitLabel,
  cancelLabel,
  onCancel,
  onSubmit,
}: SubmitButtonsProps) => {
  return <div>SubmitButtons component</div>;
};
