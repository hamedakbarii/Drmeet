import { SidebarItemProps } from "@/common/ui/sidebar";
import { ICONS } from "./icons";

const ProfileNavigationLinks: SidebarItemProps[] = [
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
];

export { ProfileNavigationLinks };
