const formatCurrency = (
  currency: number,
  locale: Intl.LocalesArgument,
  options?: Intl.NumberFormatOptions
) => new Intl.NumberFormat(locale, options).format(currency);

function valueFormatter(value: number | null) {
  return formatCurrency(value ?? 0, "fa-IR", {
    currency: "IRR",
    style: "currency",
  });
}
export { formatCurrency, valueFormatter };
