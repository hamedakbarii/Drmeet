"use client";

import { useEffect, useState, useCallback } from "react";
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
  // DeleteCenterPortfolio,
} from "../service";
import AddPortfolioPictureModal from "./addPortfolioPictureModal";
import MuiTable from "@/common/ui/table/muiTable";
import { AvailableServicesProvider } from "../../../context/availableServices";

export const CenterPortfolio = () => {
  const { userInfo } = useAppLocalStorageStore((s) => s);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const confirm = useConfirm();

  // States
  const [portfolios, setPortfolios] = useState<any[]>([]);
  const [isShowAddPictureModal, setIsShowAddPictureModal] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const centerId = workPlace?.centerId;
  const BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

  const getFullImageUrl = useCallback(
    (picturePath: string) => {
      if (!picturePath) return "";

      if (
        picturePath.startsWith("http://") ||
        picturePath.startsWith("https://")
      ) {
        return picturePath;
      }

      let normalizedPath = picturePath.trim();
      if (!normalizedPath.startsWith("/")) {
        normalizedPath = `/${normalizedPath}`;
      }

      const lastDot = normalizedPath.lastIndexOf(".");
      const lastSlash = normalizedPath.lastIndexOf("/");

      if (lastDot === -1 || lastDot < lastSlash) {
        const extensionMatch = normalizedPath.match(
          /\.(jpg|jpeg|png|gif|webp|svg|bmp)$/i,
        );

        if (!extensionMatch) {
          normalizedPath = `${normalizedPath}.jpg`;
        }
      }

      if (!BASE_URL) {
        return normalizedPath;
      }

      const baseUrl = BASE_URL.endsWith("/") ? BASE_URL.slice(0, -1) : BASE_URL;
      return `${baseUrl}${normalizedPath}`;
    },
    [BASE_URL],
  );

  const PortfolioImage = ({
    src,
    alt,
    onClick,
  }: {
    src: string;
    alt: string;
    onClick: () => void;
  }) => {
    const [imgError, setImgError] = useState(false);

    if (!src || imgError) {
      return (
        <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-lg border border-gray-200">
          <ICONS.NoImage className="w-6 h-6 text-gray-400" />
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onClick();
        }}
        aria-label={`پیش‌نمایش ${alt}`}
        className="cursor-zoom-in rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        <img
          src={getFullImageUrl(src)}
          alt={alt}
          className="w-12 h-12 object-cover rounded-lg border border-gray-200"
          onError={() => setImgError(true)}
          loading="lazy"
        />
      </button>
    );
  };

  const columns: any = [
    {
      key: "picture",
      title: "تصویر",
      render: (_: unknown, row: any) => (
        <div className="flex justify-center items-center">
          <PortfolioImage
            src={row?.picture}
            alt={`تصویر ${row?.title || row?.id || "نمونه کار"}`}
            onClick={() => setPreviewImage(getFullImageUrl(row?.picture))}
          />
        </div>
      ),
      width: "80px",
    },
    {
      key: "title",
      title: "عنوان",
      dataIndex: "title",
      render: (value: string) => (
        <div className="text-center text-sm truncate">
          {value || "بدون عنوان"}
        </div>
      ),
      width: "150px",
    },
    {
      key: "serviceName",
      title: "خدمت",
      dataIndex: "serviceName",
      render: (value: string) => (
        <div className="text-center text-sm truncate">{value || "-"}</div>
      ),
      width: "150px",
    },
    {
      key: "doctorName",
      title: "پزشک",
      dataIndex: "doctorName",
      render: (value: string) => (
        <div className="text-center text-sm truncate">{value || "-"}</div>
      ),
      width: "150px",
    },
    // {
    //   key: "actions",
    //   title: "عملیات",
    //   render: (row: any) => (
    //     <div className="flex justify-center items-center gap-2">
    //       <TooltipUI title="حذف نمونه کار" placement="bottom">
    //         <button
    //           onClick={() =>
    //             handleDelete(row?.centerServiceSelectedId || row?.id)
    //           }
    //           disabled={
    //             deletingId === (row?.centerServiceSelectedId || row?.id)
    //           }
    //           className="p-1 bg-red-500 rounded-full hover:bg-red-600 transition-colors text-white disabled:opacity-50 disabled:cursor-not-allowed"
    //         >
    //           {deletingId === (row?.centerServiceSelectedId || row?.id) ? (
    //             <ICONS.Loader className="size-4 animate-spin" />
    //           ) : (
    //             <ICONS.Remove className="size-4" />
    //           )}
    //         </button>
    //       </TooltipUI>
    //     </div>
    //   ),
    //   width: "100px",
    // },
  ];

  const { onSubmit: fetchData, isPending: isLoadingPictures } =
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

        const data = await GetAllByPortfolio(
          {
            centerId,
            doctorId: 4530,
            pageNumber,
            pageSize: 10,
          },
          // { signal },
        );

        return data;
      },
      (data) => {
        if (!data) return;

        const list = data?.data?.list ?? [];
        const pagination = data?.data?.pagination;

        setPortfolios(list);
        setTotalCount(pagination?.totalCount ?? 0);
        setTotalPages(pagination?.totalPages ?? 1);
      },
      (error) => {
        console.error("ERROR_IN_FETCHING_PORTFOLIO", error);
        toast.error("خطا در دریافت نمونه کارها");
      },
      setLoading,
    );

  const { onSubmit: addPortfolio, isPending: isAdding } = useAbortableCall(
    async (values: {
      picture: string;
      pictureExtension: string;
      pictureType: number;
      title?: string;
      centerServiceSelectedId?: number | null;
      centerDepartmentId: number | null;
    }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );
      if (!hasAccess) {
        console.error(message);
        toast.error("شما دسترسی لازم را ندارید");
        return null;
      }

      const res = await AddCenterPortfolio(4285, {
        doctorId: 4530,
        picture: values.picture,
        pictureExtension: values.pictureExtension,
        title: values.title || "",
        centerServiceSelectedId: values.centerServiceSelectedId ?? 0,
        centerDepartmentId: values.centerDepartmentId ?? 0,
      });

      setIsShowAddPictureModal(false);
      toast.success("تصویر با موفقیت اضافه شد");
      fetchData();
      return res;
    },
    undefined,
    (error) => {
      console.error("ERROR_IN_ADDING_PORTFOLIO", error);
      toast.error("خطا در افزودن تصویر");
    },
  );

  const handleDelete = async (id: number) => {
    if (!id) {
      toast.error("شناسه نمونه کار نامعتبر است");
      return;
    }

    const confirmed = await confirm({
      // title: "حذف نمونه کار",
      description: "آیا از حذف این نمونه کار اطمینان دارید؟",
      // confirmText: "حذف",
      // cancelText: "انصراف",
    });

    // if (!confirmed) return;

    setDeletingId(id);
    try {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );
      if (!hasAccess) {
        console.error(message);
        toast.error("شما دسترسی لازم را ندارید");
        return;
      }

      // فراخوانی سرویس حذف
      // await DeleteCenterPortfolio(id);
      toast.success("نمونه کار با موفقیت حذف شد");
      fetchData();
    } catch (error) {
      console.error("ERROR_IN_DELETING_PORTFOLIO", error);
      toast.error("خطا در حذف نمونه کار");
    } finally {
      setDeletingId(null);
    }
  };

  const handleAddPicture = (values: {
    picture: string;
    pictureExtension: string;
    pictureType: number;
    title?: string;
    centerServiceSelectedId?: number | null;
    centerDepartmentId: number | null;
  }) => {
    addPortfolio(values);
  };

  useEffect(() => {
    if (centerId) {
      fetchData();
    }
  }, [centerId, pageNumber]);

  return (
    <div className="p-2 h-full relative">
      <div className="w-full flex flex-col items-start gap-2">
        <h2 className="text-lg font-semibold">نمونه کارها</h2>
        <ButtonUI
          className="!min-w-fit !p-1.5 !bg-transparent disabled:!bg-gray-300/50 opacity-60 hover:opacity-100 !border !border-gray-300 !shadow-sm"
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
      </div>

      <div className="mt-4 h-full">
        <MuiTable
          rowKey="centerServiceSelectedId"
          loading={isLoadingPictures}
          columns={columns}
          data={portfolios}
          pageNumber={pageNumber}
          totalPages={totalPages}
          totalCount={totalCount}
          pageSize={10}
          onPaginationLoad={(pn) => setPageNumber(pn)}
        />
      </div>

      {previewImage && (
        <DialogUI
          open
          title="پیش‌نمایش تصویر"
          onClose={() => setPreviewImage(null)}
          maxWidth="md"
        >
          <div className="flex items-center justify-center">
            <img
              src={previewImage}
              alt="پیش‌نمایش تصویر نمونه کار"
              className="max-h-[80vh] max-w-full object-contain"
            />
          </div>
        </DialogUI>
      )}

      {isShowAddPictureModal && (
        <DialogUI
          open={isShowAddPictureModal}
          onClose={() => setIsShowAddPictureModal(false)}
          title="افزودن تصویر جدید"
          maxWidth="md"
        >
          <AvailableServicesProvider>
            <AddPortfolioPictureModal
              onClose={() => setIsShowAddPictureModal(false)}
              onAdd={handleAddPicture}
              centerId={centerId}
            />
          </AvailableServicesProvider>
        </DialogUI>
      )}
    </div>
  );
};

export default CenterPortfolio;
