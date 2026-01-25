/**
 * Converts a number to a Persian size label
 * based on digit length.
 *
 * Rule (adjust if needed):
 * - 1–6 digits  → کیلوبایت
 * - 7+ digits   → مگابایت
 */
function numberToSizeLabel(value: number) {
  if (value == null || isNaN(value)) return "";

  const numStr = Math.abs(Number(value)).toString();
  const length = numStr.length;

  const unit = length <= 6 ? "کیلوبایت" : "مگابایت";

  return `${value.toLocaleString("fa-IR")} ${unit}`;
}

export { numberToSizeLabel };
