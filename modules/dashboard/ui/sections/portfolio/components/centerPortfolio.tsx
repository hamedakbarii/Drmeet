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
import MuiTable from "@/common/ui/table/muiTable";

export const CenterPortfolio = () => {
  const { userInfo } = useAppLocalStorageStore((s) => s);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const confirm = useConfirm();

  // States
  const [pictures, setPictures] = useState<IPortfolioPicture[]>([]);
  const [isShowAddPictureModal, setIsShowAddPictureModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const centerId = workPlace?.centerId;

  const columns: any = [
    {
      id: "rowNumber",
      label: "ردیف",
      render: (_: any, index: any) => index + 1,
      width: "50px",
    },
    {
      id: "picture",
      label: "تصویر",
      render: (row: any) => (
        <img
          src={row.picture}
          alt={`تصویر ${row.id}`}
          className="w-12 h-12 object-cover rounded-lg border border-gray-200"
        />
      ),
      width: "80px",
    },
    {
      id: "id",
      label: "شناسه",
      render: (row: any) => row.id,
    },
    {
      id: "pictureType",
      label: "نوع تصویر",
      render: (row: any) => {
        const types: Record<number, string> = {
          1: "تصویر اصلی",
          2: "گالری",
          3: "اسلایدر",
        };
        return types[row.pictureType] || "نامشخص";
      },
    },
    {
      id: "pictureExtension",
      label: "پسوند",
      render: (row: any) => row.pictureExtension || "-",
    },
    {
      id: "actions",
      label: "عملیات",
      render: (row: any) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleDelete(row.id)}
            className="p-1 bg-red-500 rounded-full hover:bg-red-600 transition-colors text-white"
          >
            <ICONS.Remove className="size-4" />
          </button>
        </div>
      ),
      width: "100px",
    },
  ];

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
          pageNumber,
          pageSize: 10,
        });

        return data;
      },
      (data) => {
        if (!data) return;
        setPictures(data?.list || []);
        // setTotalCount(data?.totalCount || 0);
        // setTotalPages(Math.ceil((data?.totalCount || 0) / 10));
      },
      (error) => {
        console.error("ERROR_IN_FETCHING_PORTFOLIO", error);
        toast.error("خطا در دریافت تصاویر");
      },
      setLoading,
    );

  const { onSubmit: addPicture, isPending: isAdding } = useAbortableCall(
    async (values: {
      picture: string;
      pictureExtension: string;
      pictureType: number;
      title?: string;
    }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }

      const res = await AddCenterPortfolio({
        doctorId: 4530,
        picture: values.picture,
        pictureExtension: values.pictureExtension,
        title: values.title || "",
        centerServiceSelectedId: 1151,
      });

      if (!res) return null;
      return res.message || "تصویر با موفقیت اضافه شد";
    },
    (message) => {
      toast.success(message || "تصویر با موفقیت اضافه شد");
      setIsShowAddPictureModal(false);
      fetchPictures();
    },
    (error) => {
      console.error("ERROR_IN_ADDING_PICTURE", error);
      toast.error("خطا در افزودن تصویر");
    },
    setLoading,
  );

  // const { onSubmit: deletePicture, isPending: isDeleting } = useAbortableCall(
  //   async (pictureId: number, { signal }) => {
  //     const { hasAccess, message } = AccessControl(
  //       [User.Center],
  //       userInfo?.userRoles,
  //     );
  //     if (!hasAccess) {
  //       console.error(message);
  //       return null;
  //     }

  //     const res = await DeleteCenterPortfolio({
  //       centerId,
  //       pictureId,
  //     });

  //     if (!res) return null;
  //     return res.message || "تصویر با موفقیت حذف شد";
  //   },
  //   (message) => {
  //     toast.success(message || "تصویر با موفقیت حذف شد");
  //     fetchPictures();
  //   },
  //   (error) => {
  //     console.error("ERROR_IN_DELETING_PICTURE", error);
  //     toast.error("خطا در حذف تصویر");
  //   },
  //   setLoading,
  // );

  useEffect(() => {
    if (centerId) {
      fetchPictures();
    }
  }, [centerId, pageNumber]);

  const handleDelete = async (id: number) => {
    await confirm({
      description: "آیا از حذف این تصویر اطمینان دارید؟",
    }).then(() => {
      // deletePicture(id);
    });
  };

  const handleAddPicture = (values: {
    picture: string;
    pictureExtension: string;
    pictureType: number;
    title?: string;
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

      <div className="mt-4">
        <MuiTable
          rowKey="id"
          loading={isLoadingPictures}
          columns={columns}
          data={pictures}
          pageNumber={pageNumber}
          totalPages={totalPages}
          totalCount={totalCount}
          pageSize={10}
          onPaginationLoad={(pn) => setPageNumber(pn)}
        />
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
          />
        </DialogUI>
      )}
    </div>
  );
};

export default CenterPortfolio;
