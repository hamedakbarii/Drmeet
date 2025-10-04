import toast from "react-hot-toast";

import { editCenterInsurances } from "@/modules/dashboard/services";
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
    value: Status.Active.toString(),
  },
  {
    label: "تکمیلی",
    value: Status.DeActive.toString(),
  },
];

export const AddInsuranceByCenter = ({
  onClose,
}: AddInsuranceByCenterProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, selectedInsurances, isBaseInsurance, title },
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

      const res = await editCenterInsurances(
        {
          centerId: userInfo.user.id,
          contractedBasicInsurancesId: selectedInsurances,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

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
                StatusOptions.find(
                  (o) => o.value === isBaseInsurance.toString()
                ) || null
              }
              onChange={(o) => {
                if (!o) return setIsBaseInsurance(Status.DeActive);

                return setIsBaseInsurance(+o.value);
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
