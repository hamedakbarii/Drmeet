"use client";

import { useEffect, useRef, useState } from "react";
import { Avatar } from "@mui/material";

import { cn } from "@/lib/cn";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { DropdownItem } from "@/common/ui/dropdownItem";
import { WorkPlaceModal } from "@/common/ui/workPlaceModal";

import { NavbarMobile } from "../sections/navSidebar/navbarmobile";
import { UserSettings } from "./settings";

import { ICONS } from "@/constants/icons";
import { useRouter } from "next/navigation";
import { ButtonUI } from "@/common/ui/buttonUI";
import Link from "next/link";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const DashboardHeader = () => {
  const dispatchUserInfo = useAppLocalStorageStore((s) => s.dispatchUserInfo);
  const { dispatchToken, dispatchWorkPlace } = useAppCookieStore((s) => s);
  const router = useRouter();

  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const [menuItemsState, setMenuItemsState] = useState({
    workPlace: false,
    settings: false,
  });
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuRef) return;

    const handler = (e: any) => {
      if (!menuRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  });

  const handleLogout = async () => {
    dispatchToken(null);
    dispatchUserInfo(null);
    dispatchWorkPlace(null);

    router.push("/login");
  };

  const picture = userInfo ? userInfo.user.personalInfo.picture : null;
  const fullName = userInfo ? userInfo.user.personalInfo.fullName : null;
  const url = BASE_URL + picture;

  // console.log("fullName", fullName);
  // console.log("userInfo", userInfo);
  // console.log("--workPlace:", workPlace?.userType);

  const centerId = userInfo?.user?.centersInfo?.[0]?.id;

  return (
    <div className="dashboard-header flex flex-1 items-center justify-between border-b-2 border-b-gray-200 px-10 py-4 bg-white rounded-sm">
      <div className="flex items-center gap-2">
        <div className="space-y-1 hidden lg:block">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">{fullName}</span>
            <span className="text-gray-400 text-xs lg:text-sm">خوش آمدی</span>
          </div>
        </div>
        <div className="lg:hidden">
          <NavbarMobile />
        </div>

        {workPlace?.userType === 3 && (
          <Link
            href={`/centers/${centerId}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ButtonUI variant="contained">برو به صفحه مرکز</ButtonUI>
          </Link>
        )}
      </div>

      <div className="relative" ref={menuRef}>
        <button
          type="button"
          className="relative group cursor-pointer overflow-hidden"
          onClick={() => {
            setOpen(!open);
          }}
        >
          {picture ? (
            <Avatar className="!size-9" src={url} alt="UserPicture" />
          ) : (
            <Avatar className="!size-9 !bg-sky-200">
              {(fullName || "ا")[0].toUpperCase()}
            </Avatar>
          )}
          <div
            className={cn(
              "absolute w-20 h-7 bg-white/10 rotate-45 backdrop-blur-xs transition-all duration-700",
              open
                ? "translate-x-14 -translate-y-11"
                : "group-hover:translate-x-14 group-hover:-translate-y-11",
            )}
          />
        </button>

        <div
          className={cn(
            "absolute top-10 -left-10 border border-gray-50 shadow-md z-30 bg-white rounded-lg py-1.5 min-w-[180px] transition-all duration-500 ease-in-out before:content-none before:absolute before:-top-[5px] before:right-5 before:h-5 before:w-5 before:bg-white before:rotate-45",
            open
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible -translate-y-[20px]",
          )}
        >
          <ul className="space-y-2">
            <DropdownItem
              icon={ICONS.WorkPlace}
              label="تغییر نقش/محل کار"
              onClick={() => {
                setMenuItemsState((prev) => ({ ...prev, workPlace: true }));
                setOpen(false);
              }}
            />
            {workPlace?.userType !== 2 && (
              <DropdownItem
                icon={ICONS.Settings}
                label="تنظیمات"
                onClick={() => {
                  setMenuItemsState((prev) => ({ ...prev, settings: true }));
                  setOpen(false);
                }}
              />
            )}
            <DropdownItem
              icon={ICONS.LogOut}
              label="خروج"
              onClick={handleLogout}
            />
          </ul>
        </div>
      </div>
      {/* TODO: UnComment Notification when the backend is ready */}
      {/* <div>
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
                    className="!flex !flex-col !items-center !justify-center border border-gray-200 rounded-md"
                  >
                    <MenuItem className="!text-2xl !border-b !border-b-gray-200 w-full !flex !items-center !justify-center hover:!bg-transparent !cursor-default">
                      اعلان ها
                    </MenuItem>
                    {fakeNotifications.map((n) => (
                      <MenuItem
                        key={n.id}
                        className="!border-b !border-b-gray-300 hover:!bg-gray-50"
                      >
                        <NotificationCard notification={n} />
                      </MenuItem>
                    ))}
                    <Link
                      href="/dashboard/notifications"
                      className="text-blue-600 hover:text-blue-500"
                    >
                      <ButtonUI variant="outlined" className="!mt-4">
                        نمایش همه
                      </ButtonUI>
                    </Link>
                  </MenuList>
                </ClickAwayListener>
              </Paper>
            </Grow>
          )}
        </Popper>
      </div> */}

      {menuItemsState.settings && (
        <UserSettings
          onClose={() =>
            setMenuItemsState((prev) => ({ ...prev, settings: false }))
          }
        />
      )}
      {menuItemsState.workPlace && (
        <WorkPlaceModal
          centerId={workPlace?.centerId}
          userType={workPlace?.userType}
          onClose={() =>
            setMenuItemsState((prev) => ({ ...prev, workPlace: false }))
          }
        />
      )}
    </div>
  );
};
