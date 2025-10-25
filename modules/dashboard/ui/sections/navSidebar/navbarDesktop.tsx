"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";

import { NewSidebar } from "@/common/ui/newSidebar";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { DashboardRoutes } from "@/constants/routes";

export const SidebarDesktop = () => {
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const pathname = usePathname();

  const routes = useMemo(() => {
    if (!workPlace || !workPlace.userType) return [];

    const { userType } = workPlace;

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
