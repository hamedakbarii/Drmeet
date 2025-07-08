"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import { Sidebar, SidebarItem } from "@/components/ui/sidebar";

import { ProfileNavigationLinks } from "@/constants/links";
import { ICONS } from "@/constants/icons";

export const NavbarDesktop = () => {
  const pathname = usePathname();

  // TODO:Check if alert is needed
  const routes = useMemo(() => {
    return ProfileNavigationLinks.map((link) => ({
      ...link,
      isActive: pathname === link.href,
    }));
  }, [pathname]);

  return (
    <Sidebar className="hidden lg:block bg-gradient-to-tr from-blue-50 to-white">
      {routes.map((r) => (
        <Link key={r.href} href={r.href}>
          <SidebarItem icon={r.icon} text={r.label} active={r.isActive} />
        </Link>
      ))}
      <hr className="text-gray-300" />
      <Link href="/">
        <SidebarItem icon={ICONS.LogOut} text="خروج" />
      </Link>
    </Sidebar>
  );
};
