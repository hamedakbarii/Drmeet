"use client";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { IBankAccount } from "./types";
import { ICONS } from "@/constants/icons";

interface DeleteBankAccountModalProps {
  open: boolean;
  onClose: () => void;
  account: IBankAccount | null;
  onConfirm: () => Promise<void>;
  isLoading?: boolean;
}

export const DeleteBankAccountModal = ({
  open,
  onClose,
  account,
  onConfirm,
  isLoading,
}: DeleteBankAccountModalProps) => {
  return (
    <DialogUI
      open={open}
      onClose={onClose}
      title="حذف حساب بانکی"
      maxWidth="xs"
      fullWidth
    >
      <div className="p-6 text-center">
        {/* آیکون هشدار */}
        <div className="mx-auto w-16 h-16 mb-4 rounded-full bg-red-100 flex items-center justify-center">
          <ICONS.Trash className="size-8 text-red-600" />
        </div>

        {/* پیام تایید */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          آیا از حذف این حساب اطمینان دارید؟
        </h3>

        {account && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="font-medium text-gray-800">{account.name}</p>
            <p className="text-sm text-gray-500 font-mono mt-1">
              {account.accountNumber}
            </p>
          </div>
        )}

        <p className="text-sm text-gray-600 mb-6">
          این عملیات غیرقابل بازگشت است. لطفاً مطمئن شوید که می‌خواهید این حساب
          بانکی را حذف کنید.
        </p>

        {/* دکمه‌ها */}
        <div className="flex justify-center gap-3">
          <ButtonUI
            variant="outlined"
            color="secondary"
            onClick={onClose}
            disabled={isLoading}
          >
            انصراف
          </ButtonUI>
          <ButtonUI
            variant="contained"
            color="error"
            onClick={onConfirm}
            loading={isLoading}
            startIcon={<ICONS.Trash className="size-4" />}
          >
            حذف
          </ButtonUI>
        </div>
      </div>
    </DialogUI>
  );
};