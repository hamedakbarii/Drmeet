"use client";

import { createTheme } from "@mui/material/styles";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";

const theme = createTheme({
  direction: "rtl",
});

const rtlCache = createCache({
  key: "material-ui-rtl",
  stylisPlugins: [prefixer, rtlPlugin],
});
export { theme, rtlCache };
