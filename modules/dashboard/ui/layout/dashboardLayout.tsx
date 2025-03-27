import { DashboardHeader } from "@/modules/dashboard/ui/components/dashboardHeader";
import { NavbarDesktop } from "@/modules/dashboard/ui/sections/navSidebarSection/navbarDesktop";

interface ProfileLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout = ({ children }: ProfileLayoutProps) => {
  return (
    <div className="w-full h-full flex">
      <NavbarDesktop />
      <div className="w-full h-full px-5 py-2 space-y-1">
        <DashboardHeader />
        {children}
      </div>
    </div>
  );
};
