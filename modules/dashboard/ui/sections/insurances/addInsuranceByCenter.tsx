import toast from "react-hot-toast";

import {
  editCenterBaseInsurance,
  editCenterSupplementalInsurances,
} from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useInsurancesCtx } from "../../context/insurances";
import { AdminTable } from "./adminTable";

import { User } from "@/constants/enums/user";
import { Status } from "@/constants/enums/status";
import { ICONS } from "@/constants/icons";

interface AddInsuranceByCenterProps {
  onClose: () => void;
}

const StatusOptions = [
  {
    label: "پایه",
    value: Status.Active,
  },
  {
    label: "تکمیلی",
    value: Status.DeActive,
  },
];

// TODO: Separate the Context of CenterView and AdminView
export const AddInsuranceByCenter = ({
  onClose,
}: AddInsuranceByCenterProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: {
      isLoading,
      selectedBaseInsurances,
      selectedSupplementInsurances,
      isBaseInsurance,
      title,
    },
    actions: { setIsBaseInsurance, setTitle },
    handlers: { getInsurancesListByCenter, getInsurancesListByAdmin },
  } = useInsurancesCtx();

  const handleClose = () => {
    onClose();
  };

  const handleSearch = async () => {
    await getInsurancesListByAdmin({});
  };

  const { isPending, onSubmit } = useAbortableCall(
    async ({ signal }) => {
      if (!userInfo || User.Center !== userInfo.userType)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      let message: string | null = null;

      if (selectedBaseInsurances.length > 0) {
        const res = await editCenterBaseInsurance(
          {
            centerId: userInfo.user.id,
            contractedBasicInsurancesId: selectedBaseInsurances,
          },
          { signal }
        );
        if (!res) return;

        message = res.message;
      }
      if (selectedBaseInsurances.length > 0) {
        const res = await editCenterSupplementalInsurances(
          {
            centerId: userInfo.user.id,
            contractedSupplementalInsurancesId: selectedSupplementInsurances,
          },
          { signal }
        );
        if (!res) return;

        message = res.message;
      }

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);

      getInsurancesListByCenter({});
      handleClose();
    },
    (error) => console.log(error)
  );

  return (
    <DialogUI
      open
      title="افزودن بیمه به مرکز"
      onClose={handleClose}
      maxWidth="md"
    >
      <div className="h-11/12">
        <div className="space-y-3 h-full">
          <div className="w-full flex items-start gap-2 sm:max-w-sm">
            <TextFieldUI
              disabled={isLoading}
              label="عنوان"
              fullWidth
              value={title}
              onChange={(v) => setTitle(v)}
            />
            <AutocompleteCustom
              disabled={isLoading}
              fullWidth
              selectOption={StatusOptions}
              value={
                StatusOptions.find((o) => o.value === isBaseInsurance) || null
              }
              onChange={(o) => {
                if (!o) return setIsBaseInsurance(Status.Active);

                return setIsBaseInsurance(o.value);
              }}
              label="نوع بیمه"
            />
            <ButtonUI
              disabled={isLoading}
              type="button"
              className="!w-fit lg:!h-fit !bg-secondary disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit"
              onClick={handleSearch}
            >
              {isLoading ? (
                <ICONS.Loader className="size-5 animate-spin" />
              ) : (
                <ICONS.Search className="size-5" />
              )}
            </ButtonUI>
          </div>
          <div className="h-11/12">
            <AdminTable haveSelect />
          </div>
        </div>

        <div className="bg-white flex items-center justify-center gap-2 py-2">
          <ButtonUI
            type="button"
            loading={isPending || isLoading}
            color="secondary"
            className="!text-base !px-7 !py-1"
            onClick={() => onSubmit()}
          >
            ثبت
          </ButtonUI>
          <ButtonUI
            type="button"
            disabled={isPending || isLoading}
            color="error"
            onClick={handleClose}
            className="!text-base !px-7 !py-1"
          >
            لغو
          </ButtonUI>
        </div>
      </div>
    </DialogUI>
  );
};
