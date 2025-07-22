"use client";

import { useEffect, useState } from "react";
import { Box, Divider, Drawer, List, useMediaQuery } from "@mui/material";

import { ButtonUI } from "@/common/ui/buttonUI";
import  FilterSection from "./filterSection";

import { ICONS } from "@/constants/icons";
import { IGetDoctorsFiltersResponse } from "@/modules/doctors/services/models/IGetDoctorsFiltersResponse";


interface DoctorFilterMobileProps {
  filters: IGetDoctorsFiltersResponse | null;
}

export const DoctorFilterMobile = ({
  filters,
}: DoctorFilterMobileProps) => {
  const [open, setOpen] = useState(false);
  const largeScreen = useMediaQuery("(min-width:1024px)");

  const toggleDrawer = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  useEffect(() => {
    setOpen(false);
  }, [largeScreen]);

  const DrawerList = (
    <Box role="presentation">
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
      <List className="!px-3">
        <FilterSection filters={filters} />
      </List>
    </Box>
  );

  return (
    <div className="lg:hidden">
      <ButtonUI
        onClick={() => toggleDrawer(true)}
        className="!shadow-none !p-0 !m-0 !min-w-auto !bg-transparent !text-gray-500"
      >
        <ICONS.Filter className="size-5" />
      </ButtonUI>
      <Drawer open={open} onClose={() => toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </div>
  );
};
