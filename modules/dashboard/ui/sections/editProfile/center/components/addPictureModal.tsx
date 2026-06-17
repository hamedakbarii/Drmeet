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
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { AddPictureSchema } from "@/constants/schemas/AddPictureSchema";
import { PictureTypes, User } from "@/constants/enums";
import { FileUploadType } from "@/constants/enums";

import {
  addCenterPicture,
  getCenterPictures,
} from "@/modules/dashboard/services";
import { useEditProfileCtx } from "@/modules/dashboard/ui/context/editProfile";
import { AddPictureModalProps, CenterPicture } from "./types/types";
import { PICTURE_TYPE_OPTIONS } from "./constants";

const DEFAULT_VALUES = {
  title: "",
  picture: "",
  pictureType: null as PictureTypes | null,
};

export const AddPictureModal = ({
  onClose,
  onSuccess,
}: AddPictureModalProps) => {
  // ── Hooks ────────────────────────────────────────────────────────────────────
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const {
    states: { isLoading: isGlobalLoading },
  } = useEditProfileCtx();

  // ── State ───────────────────────────────────────────────────────────────────

  const [centerPictures, setCenterPictures] = useState<CenterPicture[]>([]);
  const [isPictureTypeError, setIsPictureTypeError] = useState(false);

  // ── Form ────────────────────────────────────────────────────────────────────

  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
    setValue,
    watch,
  } = useForm<z.infer<typeof AddPictureSchema>>({
    defaultValues: DEFAULT_VALUES,
    resolver: zodResolver(AddPictureSchema),
  });

  const selectedPictureType = watch("pictureType");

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

  // ── Callbacks ──────────────────────────────────────────────────────────────

  const loadCenterPictures = useCallback(async () => {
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

    try {
      const data = await getCenterPictures(
        { centerId: workPlace.centerId },
        { signal: new AbortController().signal },
      );

      if (!data) return;

      const pictures = data.user.picture.map((p) => ({
        id: p.pictureId,
        picture: p.picture,
        pictureExtension: p.picture.substring(p.picture.lastIndexOf(".")),
        pictureType: p.pictureType,
      }));

      setCenterPictures(pictures);
    } catch (error) {
      console.error("ERROR_IN_LOADING_CENTER_PICTURES", error);
      toast.error("خطا در بارگذاری تصاویر");
    }
  }, [userInfo?.userRoles, workPlace?.centerId]);

  const handleAddPicture = useCallback(
    async (values: z.infer<typeof AddPictureSchema>) => {
      if (values.pictureType === null || values.pictureType === undefined) {
        setIsPictureTypeError(true);
        toast.error("لطفاً نوع تصویر را انتخاب کنید");
        return;
      }
      setIsPictureTypeError(false);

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

      try {
        const result = await addCenterPicture(
          {
            centerId: workPlace.centerId,
            picture: pictureBase64,
            pictureExtension: pictureExtension,
            pictureType: values.pictureType,
          },
          { signal: new AbortController().signal },
        );

        if (!result) {
          toast.error("خطا در افزودن تصویر");
          return;
        }

        toast.success(result.message || "تصویر با موفقیت افزوده شد");

        await loadCenterPictures();

        reset(DEFAULT_VALUES);

        onSuccess?.();

        onClose();
      } catch (error) {
        console.error("ERROR_IN_ADDING_CENTER_PICTURE", error);
        toast.error("خطا در افزودن تصویر");
      }
    },
    [
      userInfo?.userRoles,
      workPlace?.centerId,
      loadCenterPictures,
      reset,
      onSuccess,
      onClose,
    ],
  );

  // ── Effects ────────────────────────────────────────────────────────────────

  useEffect(() => {
    loadCenterPictures();
  }, [loadCenterPictures]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleClose = useCallback(() => {
    reset(DEFAULT_VALUES);
    setIsPictureTypeError(false);
    onClose();
  }, [reset, onClose]);

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <DialogUI
      title="افزودن تصویر"
      open
      onClose={handleClose}
      maxWidth="md"
      contentClassName="!px-0"
    >
      <div className="pt-2 overflow-y-auto">
        <form
          onSubmit={handleSubmit(handleAddPicture)}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 px-3"
        >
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
                  disabled={isSubmitting || isGlobalLoading}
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
              label="نوع تصویر"
              fullWidth
              required
              disabled={isSubmitting || isGlobalLoading}
              selectOption={PICTURE_TYPE_OPTIONS}
              value={
                PICTURE_TYPE_OPTIONS.find(
                  (o) => o.value === selectedPictureType,
                ) || null
              }
              onChange={(option) => {
                setValue("pictureType", option?.value ?? null);
                setIsPictureTypeError(false);
              }}
            />
            {isPictureTypeError && (
              <p className="text-rose-500 text-sm mr-1.5">
                لطفاً نوع تصویر را انتخاب کنید
              </p>
            )}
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
                  disabled={isSubmitting || isGlobalLoading}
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
              disabled={isSubmitting || isGlobalLoading}
              loading={isSubmitting || isGlobalLoading}
            >
              ثبت
            </ButtonUI>
            <ButtonUI
              color="error"
              onClick={handleClose}
              className="!text-base !px-7 !py-1"
              disabled={isSubmitting || isGlobalLoading}
            >
              لغو
            </ButtonUI>
          </div>
        </form>
      </div>
    </DialogUI>
  );
};

export default AddPictureModal;
