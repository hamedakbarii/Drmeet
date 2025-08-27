import { SidebarItemProps } from "@/common/ui/sidebar";

import { User } from "../enums/user";
import { ICONS } from "../icons";

const ProfileNavigationLinks: Record<User, SidebarItemProps[]> = {
  [User.None]: [],
  [User.Admin]: [
    {
      href: "/dashboard",
      label: "خانه",
      icon: ICONS.House,
    },
    {
      href: "/dashboard/available-services",
      label: "خدمات",
      icon: ICONS.Services,
    },
  ],
  [User.Patient]: [
    {
      href: "/dashboard",
      label: "خانه",
      icon: ICONS.House,
    },
    {
      href: "/dashboard/reception-records",
      label: "سوابق مراجعه",
      icon: ICONS.History,
    },
    {
      href: "/dashboard/reserved-times",
      label: "رزروهای من",
      icon: ICONS.ClockCheck,
    },
    {
      href: "/dashboard/medical-files",
      label: "مدارک من",
      icon: ICONS.Hospital,
    },
    {
      href: "/dashboard/edit-profile",
      label: "پروفایل",
      icon: ICONS.User,
    },
  ],
  [User.Doctor]: [
    {
      href: "/dashboard/dashboard",
      label: "خانه",
      icon: ICONS.House,
    },
    {
      href: "/dashboard/shifts",
      label: "شیفت‌های من",
      icon: ICONS.Shifts,
    },
    {
      href: "/dashboard/blogs",
      label: "مقالات من",
      icon: ICONS.Blog,
    },
    {
      href: "/dashboard/sliders",
      label: "بنر",
      icon: ICONS.Images,
    },
    {
      href: "/dashboard/edit-profile",
      label: "پروفایل",
      icon: ICONS.User,
    },
  ],
  [User.Center]: [
    {
      href: "/dashboard",
      label: "خانه",
      icon: ICONS.House,
    },
    {
      href: "/dashboard/center-services",
      label: "خدمات مرکز",
      icon: ICONS.Services,
    },
    {
      href: "/dashboard/edit-profile",
      label: "پروفایل",
      icon: ICONS.User,
    },
  ],
};

const authRoutes: string[] = ["/login/*", "/register/*", "/forgotPassword"];

const publicRoutes: string[] = ["/", "/doctors/*", "/blogs/*"];

// TODO: Modify Admin Routes
const privateRoutes: Record<User, string[]> = {
  // [User.ADMIN]: [
  //   "/dashboard/*",
  //   "/consultations/*",
  //   "/edit-profile/*",
  //   "/medical-files/*",
  //   "/reception-records/*",
  //   "/reserved-times/*",
  // ],
  [User.None]: [],
  [User.Doctor]: [
    "/dashboard",
    "/dashboard/shifts/*",
    "/dashboard/edit-profile/*",
    "/dashboard/blogs/*",
    "/dashboard/sliders/*",
    "/receive-turn/*",
  ],
  [User.Admin]: ["/dashboard", "/dashboard/center-services/*"],
  [User.Center]: [
    "/dashboard",
    "/dashboard/center-services/*",
    "/dashboard/edit-profile/*",
  ],
  [User.Patient]: [
    "/dashboard",
    "/dashboard/consultations/*",
    "/dashboard/edit-profile/*",
    "/dashboard/medical-files/*",
    "/dashboard/reception-records/*",
    "/dashboard/reserved-times/*",
    "/receive-turn/*",
  ],
};

export { ProfileNavigationLinks, authRoutes, publicRoutes, privateRoutes };
