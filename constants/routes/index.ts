import { SidebarItemProps } from "@/common/ui/sidebar";

import { User } from "../enums/user";
import { ICONS } from "../icons";

const DashboardRoutes: Record<User, SidebarItemProps[]> = {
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
      href: "/dashboard/provinces",
      label: "استان",
      icon: ICONS.Province,
    },
    {
      href: "/dashboard/cities",
      label: "شهر",
      icon: ICONS.City,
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
      href: "/dashboard",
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
      href: "/dashboard/insurances",
      label: "بیمه",
      icon: ICONS.Insurance,
    },
    {
      href: "/dashboard/blogs",
      label: "مقالات",
      icon: ICONS.Blog,
    },
    {
      href: "/dashboard/center-doctors",
      label: "پزشکان",
      icon: ICONS.Doctor,
    },
    {
      href: "/dashboard/doctor-tariff",
      label: "تعرفه پزشک",
      icon: ICONS.Coins,
    },
    {
      href: "/dashboard/available-services",
      label: "خدمات",
      icon: ICONS.Services,
    },
    {
      href: "/dashboard/center-departments",
      label: "بخش",
      icon: ICONS.Departments,
    },
    {
      href: "/dashboard/consultations",
      label: "مشاوره",
      icon: ICONS.Consultation,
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

const privateRoutes: Record<User, string[]> = {
  [User.None]: [],
  [User.Doctor]: [
    "/dashboard",
    "/dashboard/shifts/*",
    "/dashboard/edit-profile/*",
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
    "/dashboard/provinces/*",
    "/dashboard/cities/*",
    "/receive-turn/*",
  ],
  [User.Center]: [
    "/dashboard",
    "/dashboard/insurances/*",
    "/dashboard/blogs/*",
    "/dashboard/center-doctors/*",
    "/dashboard/doctor-tariff/*",
    "/dashboard/available-services/*",
    "/dashboard/center-departments/*",
    "/dashboard/edit-profile/*",
    "/receive-turn/*",
    "/dashboard/consultations/*",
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

export { DashboardRoutes, authRoutes, publicRoutes, privateRoutes };
