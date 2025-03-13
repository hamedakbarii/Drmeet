"use client";

import { createTheme } from "@mui/material/styles";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";
import type {} from "@mui/x-charts/themeAugmentation";

const theme = createTheme({
  direction: "rtl",
  typography: {
    fontFamily: "var(--font-vazir)",
  },
  palette: {
    mode: "light",
  },
});

const rtlCache = createCache({
  key: "material-ui-rtl",
  stylisPlugins: [prefixer, rtlPlugin],
});
export { theme, rtlCache };
