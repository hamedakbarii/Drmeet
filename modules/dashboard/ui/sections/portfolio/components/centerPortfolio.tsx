"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useConfirm } from "@/common/ui/confirmUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { ICONS } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { User } from "@/constants/enums";
import {
  GetAllByPortfolio,
  AddCenterPortfolio,
  DeleteCenterPortfolio,
} from "../service";
import AddPortfolioPictureModal from "./addPortfolioPictureModal";
import { IPortfolioPicture } from "../service/types";

export const CenterPortfolio = () => {
  const { userInfo } = useAppLocalStorageStore((s) => s);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const confirm = useConfirm();

  // States
  const [pictures, setPictures] = useState<IPortfolioPicture[]>([]);
  const [isShowAddPictureModal, setIsShowAddPictureModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const centerId = workPlace?.centerId;

  const { onSubmit: fetchPictures, isPending: isLoadingPictures } =
    useAbortableCall(
      async ({ signal }) => {
        const { hasAccess, message } = AccessControl(
          [User.Center],
          userInfo?.userRoles,
        );
        if (!hasAccess) {
          console.error(message);
          return null;
        }

        const data = await GetAllByPortfolio({
          centerId,
          doctorId: 4530,
          pageNumber: 1,
          pageSize: 10,
        });

        return data;
      },
      (data) => {
        if (!data) return;
        setPictures(data?.list || []);
      },
      (error) => {
        console.error("ERROR_IN_FETCHING_PORTFOLIO", error);
        toast.error("خطا در دریافت تصاویر");
      },
      setLoading,
    );

  const { onSubmit: addPicture, isPending: isAdding } = useAbortableCall(
    async (
      values: {
        picture: string;
        pictureExtension: string;
        pictureType: number;
      },
      { signal },
    ) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }

      const res = await AddCenterPortfolio({
        title: "",
        centerServiceSelectedId: 0,
        doctorId: 4530,
        picture: "",
        pictureExtension: "",
      });

      if (!res) return null;
      return res.message || "تصویر با موفقیت اضافه شد";
    },
    (message) => {
      toast.success(message || "تصویر با موفقیت اضافه شد");
      setIsShowAddPictureModal(false);
      fetchPictures(); // به‌روزرسانی لیست
    },
    (error) => {
      console.error("ERROR_IN_ADDING_PICTURE", error);
      toast.error("خطا در افزودن تصویر");
    },
    setLoading,
  );

//   const { onSubmit: deletePicture, isPending: isDeleting } = useAbortableCall(
//     async (pictureId: number, { signal }) => {
//       const { hasAccess, message } = AccessControl(
//         [User.Center],
//         userInfo?.userRoles,
//       );
//       if (!hasAccess) {
//         console.error(message);
//         return null;
//       }

//       const res = await DeleteCenterPortfolio({
//         centerId,
//         pictureId,
//       });

//       if (!res) return null;
//       return res.message || "تصویر با موفقیت حذف شد";
//     },
//     (message) => {
//       toast.success(message || "تصویر با موفقیت حذف شد");
//       fetchPictures(); // به‌روزرسانی لیست
//     },
//     (error) => {
//       console.error("ERROR_IN_DELETING_PICTURE", error);
//       toast.error("خطا در حذف تصویر");
//     },
//     setLoading,
//   );

  useEffect(() => {
    fetchPictures();
  }, [centerId]);

  const handleDelete = async (id: number) => {
    await confirm({
      description: "آیا از حذف این تصویر اطمینان دارید؟",
    }).then(() => {
    //   deletePicture(id);
    });
  };

  const handleAddPicture = (values: {
    picture: string;
    pictureExtension: string;
    pictureType: number;
  }) => {
    addPicture(values);
  };

  return (
    <div className="p-2 h-full relative">
      <ButtonUI
        className="!min-w-fit !p-1.5 !bg-transparent disabled:!bg-gray-300/50 opacity-60 hover:opacity-100 !border !border-gray-300 !shadow-sm !mb-4"
        onClick={() => setIsShowAddPictureModal(true)}
        disabled={isLoadingPictures || isAdding}
      >
        <TooltipUI title="افزودن تصویر" placement="bottom">
          <ICONS.Add
            className={cn(
              "size-5",
              !isLoadingPictures && !isAdding && "text-green-600",
            )}
          />
        </TooltipUI>
      </ButtonUI>

      <div className="flex flex-wrap items-start gap-4">
        {isLoadingPictures ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="w-32 h-32 bg-gray-200 rounded-lg animate-pulse"
            />
          ))
        ) : pictures.length > 0 ? (
          pictures.map((pic) => (
            <div
              key={pic.id}
              className="relative group w-32 h-32 rounded-lg overflow-hidden border border-gray-200"
            >
              <img
                src={pic.picture}
                alt={`تصویر ${pic.id}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => handleDelete(pic.id)}
                //   disabled={isDeleting}
                  className="p-1 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
                >
                  <ICONS.Remove className="size-4 text-white" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center w-full py-8">
            هیچ تصویری یافت نشد
          </p>
        )}
      </div>

      {isShowAddPictureModal && (
        <DialogUI
          open={isShowAddPictureModal}
          onClose={() => setIsShowAddPictureModal(false)}
          title="افزودن تصویر"
          maxWidth="md"
        >
          <AddPortfolioPictureModal
            onClose={() => setIsShowAddPictureModal(false)}
            onAdd={handleAddPicture}
            isAdding={isAdding}
          />
        </DialogUI>
      )}
    </div>
  );
};

export default CenterPortfolio;
