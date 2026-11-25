"use client";

import { ICONS } from "@/constants/icons";
import { BlogsList } from "./blogsList";
import Sidebar from "./sidebar";
import { Drawer } from "@mui/material";
import { useState } from "react";
import SidebarMobile from "./sidebarMobile";

export const BlogsSection = () => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <section className="w-full h-full flex items-start justify-start gap-3 z-10 px-4">
      <Sidebar />

      <div className="flex flex-col items-end">
        <ICONS.Filter
          className="md:hidden text-gray-500 ml-4"
          onClick={toggleDrawer(true)}
        />
        <BlogsList />
      </div>

      <Drawer open={open} onClose={toggleDrawer(false)}>
        <SidebarMobile />
      </Drawer>
    </section>
  );
};
