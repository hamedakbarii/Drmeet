import { ButtonUI } from "@/components/ui/buttonUI";

import { fakeNotifications } from "@/constants/fakeData";

interface NotificationCardProps {
  notification: (typeof fakeNotifications)[number];
}

export const NotificationCard = ({ notification }: NotificationCardProps) => {
  return (
    <div className="w-[320px] flex flex-1 items-center justify-between hover:opacity-100 transition-opacity duration-300">
      <p className="truncate max-w-[70%]">{notification.message}.</p>
      <ButtonUI className="!shadow-none !bg-transparent !border !border-gray-200 !text-gray-400 hover:!border-gray-400 hover:!bg-gray-200 hover:!text-gray-500">
        جزئیات
      </ButtonUI>
    </div>
  );
};
