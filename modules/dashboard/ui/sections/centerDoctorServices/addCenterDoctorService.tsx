import { useParams } from "next/navigation";
import toast from "react-hot-toast";

import { updateDoctorAvailableServices } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import { DialogUI } from "@/common/ui/dialogUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { CenterServices } from "./centerServices";
import { useCenterDoctorServicesCtx } from "../../context/centerDoctorServices";

import { User } from "@/constants/enums";

interface AddCenterDoctorServiceProps {
  onClose: () => void;
}

export const AddCenterDoctorService = ({
  onClose,
}: AddCenterDoctorServiceProps) => {
  const params = useParams<{ doctorId: string }>();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading, selectedServices },
    handlers: { getServices },
  } = useCenterDoctorServicesCtx();

  const handleClose = () => {
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async ({ signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!workPlace || !workPlace.centerId) return null;

      const { centerId } = workPlace;

      const res = await updateDoctorAvailableServices(
        {
          centerId,
          doctorId: +params.doctorId,
          servicesAvailableId: selectedServices,
        },
        { signal }
      );
      if (!res) return;

      return res.message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      await getServices();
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
        <CenterServices />

        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
          <SubmitButtons
            loading={isPending}
            disabled={isPending}
            onSubmit={onSubmit}
            onCancel={handleClose}
          />
        </div>
      </form>
    </DialogUI>
  );
};
