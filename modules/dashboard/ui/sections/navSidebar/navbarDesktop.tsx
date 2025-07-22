"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";

import { ProfileNavigationLinks } from "@/constants/links";
import { NewSidebar } from "@/common/ui/newSidebar";

export const SidebarDesktop = () => {
  const pathname = usePathname();

  const routes = useMemo(() => {
    return ProfileNavigationLinks.map((link) => ({
      ...link,
      active: pathname === link.href,
      children: link.children?.map((c) => ({
        ...c,
        active: pathname === c.href,
      })),
    }));
  }, [pathname]);

  return <NewSidebar routes={routes} />;
};
