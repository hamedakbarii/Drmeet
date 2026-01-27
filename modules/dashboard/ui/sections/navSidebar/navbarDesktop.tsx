"use client";

import { useEffect, useState } from "react";

import { NewSidebar } from "@/common/ui/newSidebar";
import Authorization from "@/constants/routes";

import { SidebarItemProps } from "@/common/ui/sidebar";

export const SidebarDesktop = () => {
  const { generateDashboardRoutes } = new Authorization();

  const [routes, setRoutes] = useState<SidebarItemProps[]>([]);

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

  return <NewSidebar routes={routes} />;
};
