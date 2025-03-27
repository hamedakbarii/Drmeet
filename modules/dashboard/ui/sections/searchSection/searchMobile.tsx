"use client";

import { useEffect, useState } from "react";
import { Box, Divider, Drawer, List, useMediaQuery } from "@mui/material";

import { ButtonUI } from "@/components/ui/buttonUI";

import { ICONS } from "@/constants/icons";
import { SearchDesktop } from "./searchDesktop";

export const SearchMobile = () => {
  const largeScreen = useMediaQuery("(min-width:1024px)");

  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  useEffect(() => {
    setOpen(false);
  }, [largeScreen]);

  const DrawerList = (
    <Box role="presentation" width={350}>
      <List className="flex items-center justify-end !px-6">
        <ButtonUI
          type="button"
          onClick={() => toggleDrawer(false)}
          className="!shadow-none !p-1 !rounded-lg !m-0 !min-w-auto !bg-transparent !text-gray-500"
        >
          <ICONS.Close className="text-rose-500" />
        </ButtonUI>
      </List>
      <Divider />
      <List className="!px-3 !space-y-2">
        <SearchDesktop closeFunction={() => toggleDrawer(false)} />
      </List>
    </Box>
  );

  return (
    <>
      <ButtonUI
        onClick={() => toggleDrawer(true)}
        className="!shadow-none !p-0 !m-0 !min-w-auto !bg-transparent !text-gray-500"
      >
        <ICONS.Filter />
      </ButtonUI>
      <Drawer open={open} onClose={() => toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </>
  );
};
