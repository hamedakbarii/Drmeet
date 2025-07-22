"use client";

import { useAppStore } from "@/common/providers/storeProvider";

import { NavbarMobile } from "../sections/navSidebar/navbarmobile";

export const DashboardHeader = () => {
  const user = useAppStore((s) => s.user);

  const userFullName = `${user?.patientInfo.firstName} ${user?.patientInfo.lastName}`;

  return (
    <div className="flex flex-1 items-center justify-between border-b-2 border-b-gray-200 px-10 py-4 bg-white rounded-sm">
      <div className="space-y-1 hidden lg:block">
        {/* <h1 className="text-2xl font-bold">پنل بیمار</h1> */}
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700">{userFullName}</span>
          <span className="text-gray-400 text-xs lg:text-sm">خوش آمدی</span>
        </div>
      </div>
      {/* <div className="hidden lg:block w-full max-w-xs">
        TODO: Add proper fallbacks
        <Suspense fallback={<p>Loading....</p>}>
          <ErrorBoundary fallback={<p>Error...</p>}>
            <SearchField
              placeholder="نام پزشک مورد نظر را وارد کنید"
              queryOn="name"
            />
          </ErrorBoundary>
        </Suspense>
      </div> */}

      <div className="lg:hidden">
        <NavbarMobile />
      </div>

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
    </div>
  );
};
