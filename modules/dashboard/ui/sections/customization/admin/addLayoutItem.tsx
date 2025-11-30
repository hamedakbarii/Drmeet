"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import {
  layoutPageTypeOptions,
  useAdminCustomizationCtx,
} from "../../../context/customization";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { CurrencyTextFieldUI } from "@/common/ui/currencyTextField";
import { ButtonUI } from "@/common/ui/buttonUI";
import { createLayoutItems } from "@/modules/dashboard/services";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { User } from "@/constants/enums/user";
import { AddLayoutItemSchema } from "@/constants/schemas";
import { LayoutPageType } from "@/constants/enums/layoutPageType";

interface AddLayoutItemProps {
  onClose: () => void;
}

export const AddLayoutItem = ({ onClose }: AddLayoutItemProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    handlers: { getLayoutItemsList },
  } = useAdminCustomizationCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<z.infer<typeof AddLayoutItemSchema>>({
    defaultValues: {
      title: "",
      pageType: LayoutPageType.Center,
      priority: 0,
      indexFromUI: 0,
    },
    resolver: zodResolver(AddLayoutItemSchema),
  });

  const handleClose = () => {
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddLayoutItemSchema>) => {
      const { hasAccess, message } = await AccessControl(
        [User.Admin],
        userInfo?.userRoles
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }

      const res = await createLayoutItems({
        title: values.title,
        pageType: values.pageType,
        priority: values.priority,
        indexFromUI: values.indexFromUI,
      });

      if (!res) return null;

      return res.message;
    },
    (result) => {
      toast.success(result);
      getLayoutItemsList();
      handleClose();
    }
  );

  return (
    <DialogUI open title="افزودن قالب شخصی" onClose={handleClose}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        <div className="space-y-1">
          <Controller
            control={control}
            name="title"
            render={({ field }) => <TextFieldUI {...field} label="عنوان" />}
          />
          <ErrorMessage
            name="title"
            errors={errors}
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>
        <div className="space-y-1">
          <Controller
            control={control}
            name="pageType"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                selectOption={layoutPageTypeOptions}
                label="صفحه"
                value={
                  layoutPageTypeOptions.find((o) => o.value === field.value) ||
                  null
                }
                onChange={(o) =>
                  field.onChange(o ? o.value : LayoutPageType.Center)
                }
              />
            )}
          />
          <ErrorMessage
            name="pageType"
            errors={errors}
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>
        <div className="space-y-1">
          <Controller
            control={control}
            name="priority"
            render={({ field }) => (
              <CurrencyTextFieldUI {...field} label="اولویت" unit="" />
            )}
          />
          <ErrorMessage
            name="priority"
            errors={errors}
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>
        <div className="space-y-1">
          <Controller
            control={control}
            name="indexFromUI"
            render={({ field }) => (
              <CurrencyTextFieldUI {...field} label="اولویت نمایش" unit="" />
            )}
          />
          <ErrorMessage
            name="indexFromUI"
            errors={errors}
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>

        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3 sm:col-span-2">
          <ButtonUI
            loading={isPending}
            type="submit"
            color="secondary"
            className="!text-base !px-7 !py-1"
            onClick={handleSubmit(onSubmit)}
          >
            ثبت
          </ButtonUI>
          <ButtonUI
            disabled={isPending}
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
