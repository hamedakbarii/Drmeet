"use client";

import { Fragment, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
} from "@mui/material";

import { ButtonUI } from "@/components/ui/buttonUI";

import { ICONS } from "@/constants/icons";
import { routes } from "@/constants/fakeData";

export const NavbarMobile = () => {
  const [open, setOpen] = useState(false);
  const largeScreen = useMediaQuery("(min-width:640px)");

  const toggleDrawer = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  useEffect(() => {
    setOpen(false);
  }, [largeScreen]);

  const DrawerList = (
    <Box role="presentation">
      <List className="flex items-center justify-end !px-6">
        <button type="button" onClick={() => toggleDrawer(false)}>
          <ICONS.Close className="text-rose-500" />
        </button>
      </List>
      <Divider />
      <List className="!px-3 flex flex-col items-center justify-center gap-5">
        <Link href="/">
          <Image
            src={"/images/logo.png"}
            alt="logoImg"
            width={60}
            height={60}
            className="w-auto h-auto"
            priority
          />
        </Link>
        <Divider className="!w-full" />
        {routes.map(({ id, label, icon: Icon }, index) => (
          <Fragment key={id}>
            <ListItem disablePadding>
              <ListItemButton className="!space-x-2">
                <ListItemIcon className="!min-w-fit">
                  <Icon className="size-5" />
                </ListItemIcon>
                <Link href="/contact-us">
                  <ListItemText>{label}</ListItemText>
                </Link>
              </ListItemButton>
            </ListItem>
            {index !== routes.length - 1 && <Divider className="!w-full" />}
          </Fragment>
        ))}
      </List>
    </Box>
  );

  return (
    <div className="sm:hidden">
      <ButtonUI
        onClick={() => toggleDrawer(true)}
        className="!shadow-none !p-0 !m-0 !min-w-auto !bg-transparent !text-gray-500"
      >
        <ICONS.Menu className="size-6" />
      </ButtonUI>
      <Drawer open={open} onClose={() => toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </div>
  );
};
