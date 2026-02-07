"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getBanksSelectList } from "../services";

import { DialogUI } from "./dialogUI";
import { SubmitButtons } from "./submitButtons";

import { PaySchema } from "@/constants/schemas";
import { ICONS } from "@/constants/icons";
import { IGetDoctorVisitInfoResponse } from "@/modules/dashboard/services/models/IGetDoctorVisitInfoResponse";
import { IGetBanksSelectListResponse } from "../services/models/IGetBanksSelectListResponse";

interface PayModalProps {
  disabled?: boolean;
  appointmentDate: string | null;
  service: IGetDoctorVisitInfoResponse["services"][number];
  onClose: () => void;
  onSubmit: (values: { bankId: number }) => Promise<void> | void;
}

type IFormSchema = z.infer<typeof PaySchema>;

export const PayModal = ({
  disabled,
  appointmentDate,
  service,
  onSubmit,
  onClose,
}: PayModalProps) => {
  const { handleSubmit, setValue } = useForm<IFormSchema>({
    defaultValues: {
      bankId: 0,
    },
    resolver: zodResolver(PaySchema),
  });

  const { isPending: isBanksLoading, onSubmit: loadBankOptions } =
    useAbortableCall<IGetBanksSelectListResponse | null>(
      async ({ signal }) => {
        const data = await getBanksSelectList(
          {
            PageNumber: 1,
            PageSize: 10,
          },
          {
            signal,
          }
        );
        if (!data) return null;

        return data;
      },
      (data) => {
        if (!data) return;

        const firstBank = data.list[0];
        setValue("bankId", firstBank.id);
      }
    );

  const handleClose = () => {
    onClose();
  };

  useEffect(() => {
    loadBankOptions();
  }, []);

  return (
    <DialogUI
      open
      title="هدایت به درگاه پرداخت"
      onClose={handleClose}
      maxWidth="xs"
    >
      {isBanksLoading ? (
        <div className="min-h-44 flex items-center justify-center">
          <ICONS.Loader className="animate-spin size-10 text-primary" />
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <p className="text-xl font-semibold text-center">خلاصه رزرو نوبت</p>

          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <span className="font-semibold">تاریخ نوبت:</span>
              <p className="">{appointmentDate ?? "نا مشخص"}</p>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-semibold">خدمت:</span>
              <p className="">{service.name}</p>
            </div>
            <div className="flex items-center gap-1">
              <span className="">مبلغ خدمت:</span>
              <p className="">{`${service.price.toLocaleString(
                "fa-IR"
              )} ريال`}</p>
            </div>
            <hr className="text-gray-400" />
            <div className="flex items-center gap-1">
              <span className="">قابل پرداخت:</span>
              <p className="text-lg font-semibold">{`${service.payAble.toLocaleString(
                "fa-IR"
              )} ريال`}</p>
            </div>
          </div>

          <div className="flex flex-1 justify-center items-center gap-2">
            <SubmitButtons disabled={disabled} onCancel={handleClose} />
          </div>
        </form>
      )}
    </DialogUI>
  );
};
