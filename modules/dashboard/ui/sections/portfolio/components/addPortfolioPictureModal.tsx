import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";
import { useCallback, useEffect, useState } from "react";

import { AccessControl } from "@/lib/accessControl";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { FileUploadUI } from "@/common/ui/fileUploadUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import {
  AutocompleteCustom,
  ICustomAutoCompleteOptions,
} from "@/common/ui/autoCompleteUI";

import { AddPictureSchema } from "@/constants/schemas/AddPictureSchema";
import { User } from "@/constants/enums";
import { FileUploadType } from "@/constants/enums";

import { AddPictureModalProps } from "../../editProfile/center/components/types/types";
import { useAvailableServicesCtx } from "../../../context/availableServices";
import { ISelectListParams } from "@/constants/types";
import { getDoctorsSelectList } from "@/modules/doctors/services";
import { getCenterDepartments } from "@/modules/dashboard/services";

const PortfolioPictureSchema = AddPictureSchema.extend({
  centerServiceId: z.number().nullable(),
  centerDoctorId: z.number().nullable(),
  centerDepartmentId: z.number().nullable(),
});

type PortfolioPictureFormValues = z.infer<typeof PortfolioPictureSchema>;

const DEFAULT_VALUES: PortfolioPictureFormValues = {
  title: "",
  picture: "",
  pictureType: null,
  centerServiceId: null,
  centerDoctorId: null,
  centerDepartmentId: null,
};

export const AddPortfolioPictureModal = ({
  onClose,
  onSuccess,
  onAdd,
  centerId,
}: AddPictureModalProps) => {
  // __ context _________________________________________________
  const {
    states: { centerServicesList },
    handlers: { getServicesByCenter },
  } = useAvailableServicesCtx();

  // ── Hooks ────────────────────────────────────────────────────────────────────
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);

  // ── State ───────────────────────────────────────────────────────────────────

  const [isServiceError, setIsServiceError] = useState(false);
  const [isDepartmentError, setIsDepartmentError] = useState(false);
  const [doctorOptions, setDoctorOptions] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);
  const [departmentListOptions, setDepartmentListOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  // ── Form ────────────────────────────────────────────────────────────────────

  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
    setValue,
    watch,
  } = useForm<PortfolioPictureFormValues>({
    defaultValues: DEFAULT_VALUES,
    resolver: zodResolver(PortfolioPictureSchema),
  });

  const selectedServiceId = watch("centerServiceId");
  const serviceOptions =
    centerServicesList?.list.map((service) => ({
      label: service.name,
      value: service.id,
    })) ?? [];

  // ── Helper Functions ────────────────────────────────────────────────────────

  const extractPictureData = (
    picture: any,
  ): { base64: string; extension: string } => {
    let base64 = "";
    let extension = "jpg";

    if (typeof picture === "string") {
      base64 = picture;
    } else if (typeof picture === "object" && picture !== null) {
      base64 =
        picture.base64 || picture.data || picture.url || picture.file || "";
    }

    if (base64) {
      const matches = base64.match(/^data:image\/([a-zA-Z]+);/);
      if (matches && matches[1]) {
        extension = matches[1];
      } else {
        const lastDot = base64.lastIndexOf(".");
        if (lastDot !== -1) {
          extension = base64.substring(lastDot + 1).split("?")[0];
        }
      }
    }

    return { base64, extension };
  };

  const loadDoctorOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    if (!userInfo) return;

    const data = await getDoctorsSelectList(
      {
        Q: params.searchedValue,
        CenterId: userInfo.user.personalInfo.customId,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal },
    );
    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.fullName,
      value: d.id,
      picture: d.picture?.startsWith("/") ? d.picture : null,
    }));

    setDoctorOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    return data;
  };

  // ── Callbacks ──────────────────────────────────────────────────────────────

  const handleAddPicture = useCallback(
    async (values: PortfolioPictureFormValues) => {
      setIsServiceError(false);
      setIsDepartmentError(false);

      if (!values.centerServiceId) {
        setIsServiceError(true);
        toast.error("لطفاً خدمت را انتخاب کنید");
        return;
      }

      if (!values.centerDepartmentId) {
        setIsDepartmentError(true);
        toast.error("لطفاً بخش را انتخاب کنید");
        return;
      }

      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );
      if (!hasAccess) {
        toast.error(message);
        return;
      }

      if (!workPlace?.centerId) {
        toast.error("مرکز کاری انتخاب نشده است");
        return;
      }

      const { base64: pictureBase64, extension: pictureExtension } =
        extractPictureData(values.picture);

      if (!pictureBase64) {
        toast.error("لطفاً یک تصویر انتخاب کنید");
        return;
      }

      // if (!values.centerDoctorId) {
      //   toast.error("لطفاً پزشک را انتخاب کنید");
      //   return;
      // }

      try {
        await onAdd({
          centerDepartmentId: values.centerDepartmentId,
          title: values.title,
          centerServiceSelectedId: values.centerServiceId,
          doctorId: values.centerDoctorId,
          picture: pictureBase64,
          pictureExtension,
          pictureType: values.pictureType,
        });

        reset(DEFAULT_VALUES);
        onSuccess?.();
        onClose();
      } catch (error) {
        console.error("ERROR_IN_ADDING_CENTER_PICTURE", error);
      }
    },
    [
      userInfo?.userRoles,
      workPlace?.centerId,
      reset,
      onSuccess,
      onClose,
      onAdd,
    ],
  );

  // ── Effects ────────────────────────────────────────────────────────────────

  useEffect(() => {
    getServicesByCenter();
  }, []);

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleClose = useCallback(() => {
    reset(DEFAULT_VALUES);
    setIsServiceError(false);
    setIsDepartmentError(false);
    onClose();
  }, [reset, onClose]);

  const getDepartments = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    try {
      const data = await getCenterDepartments(
        {
          CenterId: centerId ?? workPlace?.centerId ?? 0,
          Title: params.searchedValue,
          PageNumber: params.PageNumber,
          PageSize: params.PageSize,
        },
        {
          signal,
        },
      );
      if (!data) return;

      const options = data.list.map((d) => ({
        label: d.name,
        value: d.id,
      }));
      setDepartmentListOptions((prev) =>
        params.PageNumber === 1 ? options : [...prev, ...options],
      );
      return data;
    } catch (error) {
      console.log("ERROR_IN_GETTING_CENTER_DEPARTMENTS", error);
    }
  };

  return (
    <DialogUI
      title="افزودن نمونه کار"
      open
      onClose={handleClose}
      maxWidth="md"
      contentClassName="!px-0"
    >
      <div className="pt-2 overflow-y-auto w-full">
        <form
          onSubmit={handleSubmit(handleAddPicture)}
          className="flex flex-col gap-2 p-4"
        >
          <div className="w-full grid grid-cols-2 gap-2">
            <div className="space-y-2 w-full">
              <Controller
                control={control}
                name="title"
                render={({ field }) => (
                  <TextFieldUI
                    {...field}
                    fullWidth
                    label="عنوان"
                    required
                    // disabled={isSubmitting || isGlobalLoading}
                  />
                )}
              />
              <ErrorMessage
                errors={errors}
                name="title"
                render={({ message }) => (
                  <p className="text-rose-500 text-sm mr-1.5">{message}</p>
                )}
              />
            </div>

            <div className="space-y-2 w-full">
              <AutocompleteCustom
                size="small"
                className="!w-full"
                label="بخش"
                fullWidth
                required
                selectOption={departmentListOptions}
                value={
                  departmentListOptions.find(
                    (o) => o.value === watch("centerDepartmentId"),
                  ) || null
                }
                onChange={(option) => {
                  setValue("centerDepartmentId", option?.value ?? null);
                  setIsDepartmentError(false);
                }}
                onLoadMore={getDepartments}
              />
              {isDepartmentError && (
                <p className="text-rose-500 text-sm mr-1.5">
                  لطفاً بخش را انتخاب کنید
                </p>
              )}
            </div>

            <div className="space-y-2 w-full">
              <AutocompleteCustom
                size="small"
                className="!w-full"
                label="خدمت"
                fullWidth
                required
                selectOption={serviceOptions}
                value={
                  serviceOptions.find((o) => o.value === selectedServiceId) ||
                  null
                }
                onChange={(option) => {
                  setValue("centerServiceId", option?.value ?? null);
                  setIsServiceError(false);
                }}
              />
              {isServiceError && (
                <p className="text-rose-500 text-sm mr-1.5">
                  لطفاً خدمت را انتخاب کنید
                </p>
              )}
            </div>

            <div className="space-y-2 w-full">
              <AutocompleteCustom
                size="small"
                className="!w-full"
                label="پزشک"
                fullWidth
                required
                selectOption={doctorOptions}
                value={
                  doctorOptions.find(
                    (o) => o.value === watch("centerDoctorId"),
                  ) || null
                }
                onChange={(option) => {
                  setValue("centerDoctorId", option?.value ?? null);
                  setIsServiceError(false);
                }}
                onLoadMore={loadDoctorOptions}
              />
              {/* {isServiceError && (
                <p className="text-rose-500 text-sm mr-1.5">
                  لطفاً پزشک را انتخاب کنید
                </p>
              )} */}
            </div>
          </div>

          <div className="col-span-2 space-y-2">
            <Controller
              control={control}
              name="picture"
              render={({ field }) => (
                <FileUploadUI
                  {...field}
                  value={field.value as any}
                  onChange={(fileData) => field.onChange(fileData)}
                  fullWidth
                  // disabled={isSubmitting || isGlobalLoading}
                  fileUploadType={FileUploadType.Banner}
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="picture"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>

          <div className="col-span-2 sticky bottom-0 bg-white flex items-center justify-center gap-2 py-1">
            <ButtonUI
              type="submit"
              color="primary"
              className="!text-base !px-7 !py-1"
              // disabled={isSubmitting || isGlobalLoading}
              // loading={isSubmitting || isGlobalLoading}
            >
              ثبت
            </ButtonUI>
            <ButtonUI
              color="error"
              onClick={handleClose}
              className="!text-base !px-7 !py-1"
              // disabled={isSubmitting || isGlobalLoading}
            >
              لغو
            </ButtonUI>
          </div>
        </form>
      </div>
    </DialogUI>
  );
};

export default AddPortfolioPictureModal;
