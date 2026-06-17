"use client";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { IBankAccount } from "./types/types";
import { ICONS } from "@/constants/icons";

interface DeleteBankAccountModalProps {
  open: boolean;
  onClose: () => void;
  account: IBankAccount | null;
  onConfirm: (data?: unknown) => void;
  isLoading?: boolean;
}

export const DeleteBankAccountModal = ({
  open,
  onClose,
  account,
  onConfirm,
  isLoading = false,
}: DeleteBankAccountModalProps) => {
  const handleConfirm = async () => {
    // ✅ باید یک آبجکت خالی پاس بدی
    onConfirm({});
  };

  return (
    <DialogUI
      open={open}
      onClose={onClose}
      title="حذف حساب بانکی"
      maxWidth="xs"
      fullWidth
    >
      <div className="p-6 text-center space-y-4">
        <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
          <ICONS.Trash className="size-8 text-red-600" />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-gray-900">
            آیا از حذف حساب اطمینان دارید؟
          </h3>

          {account && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="font-medium text-gray-900">{account.name}</p>
              <p className="text-sm text-gray-600 font-mono mt-1">
                {account.accountNumber}
              </p>
            </div>
          )}
        </div>

        <p className="text-sm text-gray-600">
          این عملیات{" "}
          <span className="font-semibold text-red-600">غیرقابل بازگشت</span>{" "}
          است.
        </p>

        <div className="flex justify-center gap-3 pt-4 border-t bg-white sticky bottom-0 py-3">
          <ButtonUI
            variant="outlined"
            color="secondary"
            onClick={onClose}
            disabled={isLoading}
            className="!px-6"
          >
            انصراف
          </ButtonUI>
          <ButtonUI
            variant="contained"
            color="error"
            onClick={handleConfirm}
            loading={isLoading}
            className="!px-6"
            startIcon={<ICONS.Trash className="size-4" />}
          >
            حذف حساب
          </ButtonUI>
        </div>
      </div>
    </DialogUI>
  );
};
