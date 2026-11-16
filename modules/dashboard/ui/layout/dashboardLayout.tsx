import { DashboardHeader } from "@/modules/dashboard/ui/components/dashboardHeader";
import { SidebarDesktop } from "@/modules/dashboard/ui/sections/navSidebar/navbarDesktop";

interface ProfileLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout = ({ children }: ProfileLayoutProps) => {
  return (
    <div className="w-full min-h-full flex bg-gray-50 gap-2">
      <SidebarDesktop />
      <div className="dashboard-content w-full h-full px-5 py-2 space-y-1">
        <DashboardHeader />
        {children}
      </div>
    </div>
  );
};
