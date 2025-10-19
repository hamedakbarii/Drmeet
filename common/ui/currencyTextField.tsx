import { useState } from "react";
import { TextFieldUI } from "./textFieldUI";

interface CurrencyTextFieldUIProps {
  value: number | string;
  onChange: (value: number) => void;
  label?: string;
  disabled?: boolean;
  locale?: Intl.LocalesArgument;
  unit?: string;
}

export const CurrencyTextFieldUI = ({
  value,
  onChange,
  label = "مبلغ",
  disabled = false,
  locale = "fa-IR",
  unit = "ريال",
}: CurrencyTextFieldUIProps) => {
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat(locale).format(val);

  const reverseFormat = (val: string): number => {
    // Replace Persian/Arabic digits with English digits and remove non-digits
    const englishDigits = val
      .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
      .replace(/[^\d]/g, "");
    return Number(englishDigits || 0);
  };

  const [displayValue, setDisplayValue] = useState<string>(
    value ? formatCurrency(Number(value)) : ""
  );

  const handleChange = (v: string) => {
    if (v === "") {
      // User cleared the input
      setDisplayValue("");
      onChange(0);
      return;
    }

    // Step 1 — reverse format current text to get the numeric value
    const previousNumeric = reverseFormat(displayValue);

    // Step 2 — reverse format new input
    const nextNumeric = reverseFormat(v);

    // Step 3 — pick the numeric value
    const numericValue = nextNumeric || previousNumeric;

    // Step 4 — re-format
    const formatted = numericValue ? formatCurrency(numericValue) : "";
    setDisplayValue(formatted);
    onChange(numericValue);
  };

  return (
    <TextFieldUI
      label={label}
      disabled={disabled}
      value={displayValue}
      onChange={handleChange}
      InputProps={{
        endAdornment: unit ? <span>{unit}</span> : undefined,
      }}
    />
  );
};
