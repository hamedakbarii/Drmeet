"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";

import { NewSidebar } from "@/common/ui/newSidebar";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { DashboardRoutes } from "@/constants/routes";

export const SidebarDesktop = () => {
  const userType = useAppCookieStore((s) => s.userType);
  const pathname = usePathname();

  const routes = useMemo(() => {
    if (!userType) return [];

    return DashboardRoutes[userType].map((link) => ({
      ...link,
      active: pathname === link.href,
      children: link.children?.map((c) => ({
        ...c,
        active: pathname === c.href,
      })),
    }));

    // return routes;
  }, [pathname]);

  return <NewSidebar routes={routes} />;
};
