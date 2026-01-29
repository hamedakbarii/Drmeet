"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Box, Divider, Drawer, List, useMediaQuery } from "@mui/material";

import { cn } from "@/lib/cn";
import Authorization from "@/constants/routes";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";

import { ICONS } from "@/constants/icons";
import { SidebarItemProps } from "@/common/ui/sidebar";

export const NavbarMobile = () => {
  const { workPlace, dispatchToken, dispatchWorkPlace } = useAppCookieStore(
    (s) => s
  );
  const dispatchUserInfo = useAppLocalStorageStore((s) => s.dispatchUserInfo);
  const router = useRouter();
  const pathname = usePathname();
  const largeScreen = useMediaQuery("(min-width:1024px)");
  const { generateDashboardRoutes } = new Authorization();

  const [routes, setRoutes] = useState<SidebarItemProps[]>([]);
  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  const handleLogout = async () => {
    dispatchToken(null);
    dispatchUserInfo(null);
    dispatchWorkPlace(null);

    router.push("/");
  };

  useEffect(() => {
    setOpen(false);
  }, [largeScreen]);

  useEffect(() => {
    const loadRoutes = async () => {
      const data = await generateDashboardRoutes();
      setRoutes(
        data.map((link) => ({
          ...link,
          children: link.children?.map((c) => ({
            ...c,
          })),
        }))
      );
    };

    loadRoutes();
  }, []);

  const DrawerList = (
    <Box role="presentation" width={250}>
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
        {/* <div className="w-full max-w-xs">
          <SearchField label="جستجو" queryKey="name" />
        </div> */}
        {routes.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href ?? ""}
            onClick={() => toggleDrawer(false)}
          >
            <li
              className={cn(
                "relative flex items-center py-2 px-3 my-1 font-semibold rounded-md cursor-pointer transition-colors group gap-2",
                pathname === href
                  ? "bg-gradient-to-tr from-blue-200 to-blue-100 text-blue-800"
                  : "hover:bg-blue-50 text-gray-600"
              )}
            >
              {Icon && <Icon size={20} />}
              <span className="overflow-hidden transition-all">{label}</span>
            </li>
          </Link>
        ))}
        <hr className="text-gray-300" />
        <button
          type="button"
          onClick={handleLogout}
          className="cursor-pointer hover:bg-blue-50 text-gray-600 w-full"
        >
          <li className="relative flex items-center py-2 px-3 my-1 font-semibold rounded-md cursor-pointer transition-colors group">
            <ICONS.LogOut size={20} />
            <span className="overflow-hidden transition-all">خروج</span>
          </li>
        </button>
      </List>
    </Box>
  );

  return (
    <>
      <ButtonUI
        onClick={() => toggleDrawer(true)}
        className="!shadow-none !p-0 !m-0 !min-w-auto !bg-transparent !text-gray-500"
      >
        <ICONS.Menu />
      </ButtonUI>
      <Drawer open={open} onClose={() => toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </>
  );
};
