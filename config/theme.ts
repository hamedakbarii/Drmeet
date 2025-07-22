"use client";

import { createTheme } from "@mui/material/styles";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";
import { faIR } from "@mui/material/locale";

const theme = createTheme(
  {
    direction: "rtl",
    typography: {
      fontFamily: "var(--font-vazir)",
    },
    palette: {
      mode: "light",
      secondary: {
        main: "#5b61fa",
      },
      success: {
        main: "#eefce9",
        contrastText: "#65d13f",
      },
      error: {
        main: "#fce6dd",
        contrastText: "#ed7356",
      },
    },
  },
  faIR
);

const rtlCache = createCache({
  key: "material-ui-rtl",
  stylisPlugins: [prefixer, rtlPlugin],
});
export { theme, rtlCache };
