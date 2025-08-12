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
        main: "#00a63e",
        contrastText: "#fff",
      },
      error: {
        main: "#ec003f",
        contrastText: "#fff",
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
