import { SidebarItemProps } from "@/common/ui/sidebar";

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
    {
      href: "/dashboard/insurances",
      label: "بیمه",
      icon: ICONS.Insurance,
    },
    {
      href: "/dashboard/expertises",
      label: "تخصص",
      icon: ICONS.Expertise,
    },
    {
      href: "/dashboard/center-types",
      label: "نوع مراکز",
      icon: ICONS.Type,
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
      href: "/dashboard/doctor-tariff",
      label: "تعرفه پزشک",
      icon: ICONS.Coins,
    },
    {
      href: "/dashboard/center-services",
      label: "خدمات مرکز",
      icon: ICONS.Services,
    },
    {
      href: "/dashboard/insurances",
      label: "بیمه",
      icon: ICONS.Insurance,
    },
    // TODO: Remove expertise access for center
    {
      href: "/dashboard/expertises",
      label: "تخصص",
      icon: ICONS.Expertise,
    },
    // TODO: Remove centerType access for center
    {
      href: "/dashboard/center-types",
      label: "نوع مراکز",
      icon: ICONS.Type,
    },
    {
      href: "/dashboard/edit-profile",
      label: "پروفایل",
      icon: ICONS.User,
    },
  ],
};

const authRoutes: string[] = ["/login/*", "/register/*", "/forgotPassword"];

const publicRoutes: string[] = ["/", "/doctors/*", "/blogs/*", "/centers/*"];
const publicRoutes: string[] = ["/", "/doctors/*", "/blogs/*", "/centers/*"];

const privateRoutes: Record<User, string[]> = {
  [User.None]: [],
  [User.Doctor]: [
    "/dashboard",
    "/dashboard/shifts/*",
    "/dashboard/edit-profile/*",
    "/dashboard/blogs/*",
    "/dashboard/blogs/*",
    "/dashboard/sliders/*",
    "/receive-turn/*",
  ],
  [User.Admin]: [
    "/dashboard",
    "/dashboard/available-services/*",
    "/dashboard/insurances/*",
    "/dashboard/expertises/*",
    "/dashboard/center-types/*",
  ],
  [User.Center]: [
    "/dashboard",
    "/dashboard/doctor-tariff/*",
    "/dashboard/center-services/*",
    "/dashboard/edit-profile/*",
    "/dashboard/insurances/*",
    // TODO: Remove expertises route access
    "/dashboard/expertises/*",
    // TODO: Remove centerType route access
    "/dashboard/center-types/*",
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
