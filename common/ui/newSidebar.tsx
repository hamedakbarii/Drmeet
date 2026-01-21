"use client";

import Script from "next/script";
import { ForwardRefExoticComponent, RefAttributes, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { LucideProps } from "lucide-react";

import { cn } from "@/lib/cn";

import { useAppLocalStorageStore } from "../providers/localStorageStoreProvider";
import { useAppCookieStore } from "../providers/cookieStoreProvider";

import { SidebarItemProps } from "./sidebar";

import { ICONS } from "@/constants/icons";

import "./styles/sidebar.css";

export const NewSidebar = ({
  routes,
}: {
  routes: {
    href?: string;
    icon?: ForwardRefExoticComponent<
      Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
    >;
    label: string;
    alert?: boolean;
    children?: SidebarItemProps[];
  }[];
}) => {
  const dispatchUserInfo = useAppLocalStorageStore((s) => s.dispatchUserInfo);
  const { dispatchToken, dispatchWorkPlace } = useAppCookieStore((s) => s);
  const router = useRouter();

  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = async () => {
    dispatchToken(null);
    dispatchUserInfo(null);
    dispatchWorkPlace(null);

    router.push("/");
  };

  return (
    <aside
      className={cn(
        "sidebar bg-gray-200 shadow-sm border-l border-l-gray-300 rounded-l-lg hidden lg:block",
        isCollapsed && "collapsed"
      )}
    >
      <Script src="/script.js" strategy="beforeInteractive" />
      {/* Sidebar Header */}
      <header className="sidebar-header">
        <Link href="/dashboard" className="header-logo">
          <Image
            priority
            src="/images/logo.png"
            className="overflow-hidden transition-all mx-auto"
            width={isCollapsed ? 0 : 64}
            height={isCollapsed ? 0 : 40}
            alt="logo"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          />
        </Link>
        <button
          className="sidebar-toggler"
          onClick={() => setIsCollapsed((prev) => !prev)}
        >
          <span>
            <ICONS.ChevronLeft className="size-5" />
          </span>
        </button>
      </header>

      <nav className="sidebar-nav">
        {/* Primary Top Nav */}
        <ul className="nav-list primary-nav">
          {routes.map((r) => (
            <SidebarItem key={r.label} route={r} />
          ))}
        </ul>

        {/* Secondary Top Nav */}
        <ul className="nav-list secondary-nav">
          <li className="nav-item">
            <a href="#" className="nav-link">
              <span>
                <ICONS.QuestionMark className="size-5" />
              </span>
              <span className="nav-label">راهنما</span>
            </a>
          </li>
          <li className="nav-item">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full cursor-pointer nav-link"
            >
              <span>
                <ICONS.LogOut className="size-5" />
              </span>
              <span className="nav-label">خروج</span>
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

const SidebarItem = ({
  route,
}: {
  route: {
    href?: string;
    icon?: ForwardRefExoticComponent<
      Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
    >;
    label: string;
    alert?: boolean;
    children?: SidebarItemProps[];
  };
}) => {
  const pathname = usePathname();
  const isActive =
    route.href === "/dashboard"
      ? pathname === "/dashboard" // only exact match
      : pathname === route.href || pathname.startsWith(`${route.href}/`);

  if (route.children)
    return (
      <li className="nav-item dropdown-container">
        <button className="cursor-pointer w-full nav-link dropdown-toggle">
          <span>{route.icon && <route.icon className="size-5" />}</span>
          <span className="nav-label">{route.label}</span>
          <span className="dropdown-icon">
            <ICONS.ChevronDown />
          </span>
        </button>

        {/* Dropdown Menu */}
        <ul className="dropdown-menu">
          <li className={cn("nav-item", isActive && "active")}>
            <button className="nav-link dropdown-title">{route.label}</button>
          </li>
          {route.children.map((child) => (
            <li
              key={child.label}
              className={cn(
                "nav-item",
                (pathname === child.href || pathname.includes(child.href)) &&
                  "active"
              )}
            >
              <Link href={child.href ?? ""} className="nav-link dropdown-link">
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </li>
    );

  return (
    <li className={cn("nav-item", isActive && "active")}>
      <Link href={route.href ?? ""} className="nav-link">
        <span>{route.icon && <route.icon className="size-5" />}</span>
        <span className="nav-label">{route.label}</span>
      </Link>
    </li>
  );
};
