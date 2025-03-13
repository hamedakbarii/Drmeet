"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import {
  ClickAwayListener,
  Grow,
  MenuItem,
  MenuList,
  Paper,
  Popper,
} from "@mui/material";

import { ButtonUI } from "@/components/ui/buttonUI";
import { SearchField } from "@/components/ui/searchField";

import { NavSidebarMobile } from "../sections/navSidebarSection/navSidebarMobile";

import { ICONS } from "@/constants/icons";

export const DashboardHeader = () => {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }

    setOpen(false);
  };

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Tab") {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  }

  const prevOpen = useRef(open);
  useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current!.focus();
    }

    prevOpen.current = open;
  }, [open]);

  return (
    <div className="flex flex-1 items-center justify-between border-b-2 border-b-gray-200 px-5 py-2">
      <div className="space-y-1 hidden md:block">
        <h1 className="text-2xl font-bold">پنل بیمار</h1>
        <span className="text-gray-400 text-xs lg:text-sm">
          خوش آمدی
          {/* TODO: Put loggedin User Picture and name here */}
          <span className="font-semibold text-slate-700"> drMeet</span>
        </span>
      </div>
      <div className="hidden md:block w-full max-w-xs">
        {/* TODO: Add proper fallbacks */}
        <Suspense fallback={<p>Loading....</p>}>
          <ErrorBoundary fallback={<p>Error...</p>}>
            <SearchField
              placeholder="نام پزشک مورد نظر را وارد کنید"
              queryOn="name"
            />
          </ErrorBoundary>
        </Suspense>
      </div>

      <div className="md:hidden">
        <NavSidebarMobile />
      </div>

      <div>
        <ButtonUI
          className="!shadow-none !p-2 !rounded-lg !m-0 !min-w-auto !bg-transparent hover:!bg-gray-100 !text-black/80 hover:!text-black !border !border-gray-400"
          ref={anchorRef}
          id="composition-button"
          aria-controls={open ? "composition-menu" : undefined}
          aria-expanded={open ? "true" : undefined}
          aria-haspopup="true"
          onClick={handleToggle}
        >
          {open ? (
            <ICONS.Notification className="size-5" />
          ) : (
            <ICONS.HasNotification className="size-5" />
          )}
        </ButtonUI>
        <Popper
          open={open}
          anchorEl={anchorRef.current}
          role={undefined}
          placement="bottom-end"
          transition
          disablePortal
          className="!z-10"
        >
          {({ TransitionProps, placement }) => (
            <Grow
              {...TransitionProps}
              style={{
                transformOrigin:
                  placement === "bottom-start" ? "left top" : "left bottom",
              }}
            >
              <Paper>
                <ClickAwayListener onClickAway={handleClose}>
                  <MenuList
                    autoFocusItem={open}
                    id="composition-menu"
                    aria-labelledby="composition-button"
                    onKeyDown={handleListKeyDown}
                  >
                    <MenuItem onClick={handleClose}>Profile</MenuItem>
                    <MenuItem onClick={handleClose}>My account</MenuItem>
                    <MenuItem onClick={handleClose}>Logout</MenuItem>
                  </MenuList>
                </ClickAwayListener>
              </Paper>
            </Grow>
          )}
        </Popper>
      </div>
    </div>
  );
};
