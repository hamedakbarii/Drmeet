"use client";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { ICONS } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { useEffect, useState } from "react";
import AddSocialMediaModal from "./components/AddSocialMediaModal";
import { getCenterSocialMedia } from "./service";
import MuiTable from "@/common/ui/table/muiTable";
import toast from "react-hot-toast";

interface SocialMediaType {
  id: string | number;
  name: string;
  url: string;
  icon?: string;
  isActive: boolean;
  createdAt: string;
}

const SocialMedia = () => {
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const [isOpenAddSocialModal, setOpenAddSocialModal] = useState(false);
  const [socials, setSocials] = useState<SocialMediaType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRow, setSelectedRow] = useState<string | number | null>(null);

  const fetchAll = async () => {
    if (!workPlace?.centerId) {
      toast("شناسه مرکز یافت نشد");
      return;
    }

    setIsLoading(true);
    try {
      const res = await getCenterSocialMedia(workPlace?.centerId);
      setSocials(res?.data || []);
    } catch (err) {
      console.log(err);
      toast.error("خطا در دریافت اطلاعات");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, [workPlace?.centerId]);

  const columns = [
    {
      key: "name",
      title: "نام شبکه اجتماعی",
      field: "name",
      width: 200,
      sortable: true,
    },
    {
      key: "address",
      title: "آدرس",
      field: "address",
      width: 300,
      render: (params: any) => (
        <a
          href={params?.value}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline truncate block max-w-[250px]"
        >
          {params?.value}
        </a>
      ),
    },
    {
      key: "actions",
      title: "عملیات",
      field: "actions",
      width: 150,
      render: (params: any) => (
        <div className="flex items-center gap-2">
          <TooltipUI title="ویرایش" placement="top">
            <button
              onClick={() => handleEdit(params.row)}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ICONS.Edit className="size-5 text-blue-600" />
            </button>
          </TooltipUI>
          <TooltipUI title="حذف" placement="top">
            <button
              onClick={() => handleDelete(params.row.id)}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ICONS.Remove className="size-5 text-red-600" />
            </button>
          </TooltipUI>
        </div>
      ),
    },
  ];

  const handleEdit = (row: SocialMediaType) => {
    // TODO: پیاده‌سازی ویرایش
    console.log("Edit:", row);
  };

  const handleDelete = (id: string | number) => {
    // TODO: پیاده‌سازی حذف
    console.log("Delete:", id);
  };

  return (
    <>
      <div className="w-full h-full flex flex-col">
        <div className="flex flex-col justify-between items-start">
          <ButtonUI
            className="!min-w-fit !p-1.5 !bg-transparent disabled:!bg-gray-300/50 opacity-60 hover:opacity-100 !border !border-gray-300 !shadow-sm !mb-4"
            onClick={() => setOpenAddSocialModal(true)}
          >
            <TooltipUI title="افزودن تصویر" placement="bottom">
              <ICONS.Add className={cn("size-5 text-green-600")} />
            </TooltipUI>
          </ButtonUI>
        </div>

        <div className="w-full h-full bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <MuiTable
            rowKey="id"
            // selectedRow={selectedRow}
            // onSelectedRowChange={(id: any) => setSelectedRow(id)}
            columns={columns}
            loading={isLoading}
            data={socials}
            // pagination
            pageSize={10}
            // rowsPerPageOptions={[5, 10, 25]}
          />
        </div>
      </div>

      {isOpenAddSocialModal && (
        <AddSocialMediaModal
          onClose={() => {
            setOpenAddSocialModal(false);
          }}
          centerId={workPlace?.centerId}
        />
      )}
    </>
  );
};

export default SocialMedia;
