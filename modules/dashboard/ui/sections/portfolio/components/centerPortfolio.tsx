"use client";

import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";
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
import MuiTable, { IColumn } from "@/common/ui/table/muiTable";
import { AvailableServicesProvider } from "../../../context/availableServices";

interface IAddPortfolioValues {
  title?: string;
  centerServiceId: number;
  doctorId?: number | null;
  centerDepartmentId?: number | null;
  picture: string;
  pictureExtension: string;
  pictureType?: number | null;
}

export const CenterPortfolio = () => {
  const { userInfo } = useAppLocalStorageStore((s) => s);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const confirm = useConfirm();

  // States
  const [portfolios, setPortfolios] = useState<any[]>([]);
  const [isShowAddPictureModal, setIsShowAddPictureModal] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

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
          className="w-8 h-8 object-cover rounded-lg border border-gray-200"
          onError={() => setImgError(true)}
          loading="lazy"
        />
      </button>
    );
  };

  const deleteHandler = async (portfolioId: number, title?: string) => {
    if (!centerId) {
      toast.error("مرکز یافت نشد");
      return;
    }

    try {
      await confirm({
        description: `آیا از حذف نمونه کار${title ? ` «${title}»` : ""} مطمئنید؟`,
      });
    } catch {
      return;
    }

    try {
      await DeleteCenterPortfolio(centerId, portfolioId);

      toast.success("نمونه کار با موفقیت حذف شد");

      fetchData();
    } catch (error) {
      console.error("ERROR_IN_DELETING_PORTFOLIO:", error);
      toast.error("خطا در حذف نمونه کار");
    }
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
      key: "centerDepartmentSelectedName",
      title: "بخش",
      dataIndex: "centerDepartmentSelectedName",
      render: (value: string) => (
        <div className="text-center text-sm truncate">{value || "-"}</div>
      ),
      width: "150px",
    },
    {
      key: "centerServiceName",
      title: "خدمت",
      dataIndex: "centerServiceName",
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
    {
      key: "",
      title: "عملیات",
      dataIndex: "doctorName",
      render: (v: any, r: any) => (
        <div
          className="flex justify-center items-center
         text-red-500"
          onClick={() => {
            console.log(r);

            deleteHandler(r.id, r.title);
          }}
        >
          <TooltipUI title="حذف">
            <ICONS.Remove size={18} />
          </TooltipUI>
        </div>
      ),
      width: "150px",
    },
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
    );

  const { onSubmit: addPortfolio, isPending: isAdding } = useAbortableCall(
    async (values: IAddPortfolioValues) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );
      if (!hasAccess) {
        console.error(message);
        toast.error("شما دسترسی لازم را ندارید");
        return null;
      }

      if (centerId == null) {
        toast.error("مرکز یافت نشد");
        return null;
      }

      const res = await AddCenterPortfolio(centerId, {
        title: values.title || "",
        centerServiceId: values.centerServiceId,
        doctorId: values.doctorId ?? null,
        picture: values.picture,
        pictureExtension: values.pictureExtension,
      });

      setIsShowAddPictureModal(false);
      fetchData();
      return res;
    },
    undefined,
    (error) => {
      console.error("ERROR_IN_ADDING_PORTFOLIO", error);
      toast.error("خطا در افزودن تصویر");
    },
  );

  const handleAddPicture = (values: IAddPortfolioValues) => {
    addPortfolio(values);
  };

  useEffect(() => {
    if (centerId) {
      fetchData();
    }
  }, [centerId, pageNumber]);

  return (
    <div className="p-2 flex flex-col relative">
      <div className="w-full flex flex-col items-start gap-2 shrink-0">
        <h2 className="text-lg font-semibold">نمونه کارها</h2>
        <div className="flex items-center gap-2">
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

          <ButtonUI
            className="!min-w-fit !p-1.5 !bg-transparent disabled:!bg-gray-300/50 opacity-60 hover:opacity-100 !border !border-gray-300 !shadow-sm"
            onClick={() => fetchData()}
            disabled={isLoadingPictures || isAdding}
          >
            <TooltipUI title="بازنشانی" placement="bottom">
              <ICONS.Refresh
                className={cn(
                  "size-5",
                  isLoadingPictures ? "animate-spin" : "text-sky-600",
                )}
              />
            </TooltipUI>
          </ButtonUI>
        </div>
      </div>

      <div className="mt-4 h-[calc(100vh-240px)]">
        <MuiTable
          rowKey="id"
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
