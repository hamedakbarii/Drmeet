import toast from "react-hot-toast";

import { editCenterServices } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { useAvailableServicesCtx } from "../../context/availableServices";
import { AvailableServices } from "./availableServices";

import { User } from "@/constants/enums/user";

interface AddServiceByCenterProps {
  onClose: () => void;
}

export const AddServiceByCenter = ({ onClose }: AddServiceByCenterProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading, selectedServices },
    handlers: { getServicesByCenter },
  } = useAvailableServicesCtx();

  const handleClose = () => {
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async ({ signal }) => {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      const { centerId } = workPlace;

      const res = await editCenterServices(
        {
          centerId,
          services: selectedServices.map((s) => ({
            servicesAvailableId: s,
          })),
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);

      getServicesByCenter();
      handleClose();
    },
    (error) => console.log(error)
  );

  return (
    <DialogUI
      open
      title="افزودن خدمات به مرکز"
      onClose={handleClose}
      maxWidth="md"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();

          onSubmit();
        }}
        className="h-11/12"
      >
        <div className="space-y-1 h-full">
          <AvailableServices />
        </div>

        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
          <ButtonUI
            loading={isPending || isLoading}
            type="submit"
            color="secondary"
            className="!text-base !px-7 !py-1"
            onClick={() => onSubmit()}
          >
            ثبت
          </ButtonUI>
          <ButtonUI
            disabled={isPending || isLoading}
            color="error"
            onClick={handleClose}
            className="!text-base !px-7 !py-1"
          >
            لغو
          </ButtonUI>
        </div>
      </form>
    </DialogUI>
  );
};
