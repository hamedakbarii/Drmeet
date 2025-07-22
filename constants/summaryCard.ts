const SummaryCardColors = {
  wallet: "#eeffe5",
  "visit-history": "#ecf0ff",
  "blood-sugar": "#b34958",
  "blood-pressure": "#faf5ff",
} as const;

type ISummaryCardColors = keyof typeof SummaryCardColors;

export {
  SummaryCardColors,
  type ISummaryCardColors
}