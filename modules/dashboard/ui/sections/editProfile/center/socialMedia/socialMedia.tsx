"use client";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { getSocialIcon, ICONS } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { useEffect, useState } from "react";
import AddSocialMediaModal from "./components/AddSocialMediaModal";
import {
  getAllSocialMedia,
  // getCenterSocialMedia,
  RemoveSocialMedia,
} from "./service";
import MuiTable from "@/common/ui/table/muiTable";
import toast from "react-hot-toast";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

interface SocialMediaType {
  id: string | number;
  platformIndex: number;
  centerId: number;
  name: string;
  address: string;
  picture: string;
}

// interface ISocial {
//   name: string;
//   platformIndex: number;
// }

const SocialMedia = () => {
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const [isOpenAddSocialModal, setOpenAddSocialModal] = useState(false);
  const [socials, setSocials] = useState<SocialMediaType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  // const [selectedRow, setSelectedRow] = useState<string | number | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchAll = async () => {
    if (!workPlace?.centerId) {
      toast("شناسه مرکز یافت نشد");
      return;
    }

    setIsLoading(true);
    try {
      const res = await getAllSocialMedia();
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
      key: "picture",
      dataIndex: "picture",
      title: "تصویر",
      field: "picture",
      width: 200,
      render: (_: any, row: SocialMediaType) => {
        const iconSrc = getSocialIcon(row.name);
        return (
          <div className="flex justify-center items-center">
            <img
              src={iconSrc}
              alt={row.name}
              className="w-8 h-8 object-contain rounded-full"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  "/images/socials/facebook.png";
              }}
            />
          </div>
        );
      },
    },
    {
      key: "name",
      dataIndex: "name",
      title: "نام شبکه اجتماعی",
      field: "name",
      width: 200,
    },
    // {
    //   key: "address",
    //   dataIndex: "address",
    //   title: "آدرس",
    //   field: "address",
    //   width: 300,
    //   render: (params: any) => (
    //     <a
    //       href={params?.value}
    //       target="_blank"
    //       rel="noopener noreferrer"
    //       className="text-blue-600 hover:underline truncate block max-w-[250px]"
    //     >
    //       {params}
    //     </a>
    //   ),
    // },
    {
      key: "actions",
      title: "عملیات",
      field: "actions",
      width: 150,
      render: (r: any, params: any) => (
        <div className="flex items-center justify-center gap-2">
          {/* <TooltipUI title="ویرایش" placement="top">
            <button
              onClick={() => handleEdit(params.row)}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ICONS.Edit className="size-5 text-blue-600" />
            </button>
          </TooltipUI> */}
          <TooltipUI title="حذف" placement="top">
            <button
              onClick={() => handleDeleteClick(params.id)}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ICONS.Remove className="size-4 text-red-600" />
            </button>
          </TooltipUI>
        </div>
      ),
    },
  ];

  // const handleEdit = (row: SocialMediaType) => {
  //   console.log("Edit:", row);
  // };

  const handleDeleteClick = (id: number) => {
    setDeleteTargetId(id);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;

    setIsDeleting(true);
    try {
      await RemoveSocialMedia(deleteTargetId);
      await fetchAll();
    } catch (err) {
      console.log(err);
      toast.error("خطا در حذف شبکه اجتماعی");
    } finally {
      setIsDeleting(false);
      setDeleteDialogOpen(false);
      setDeleteTargetId(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteDialogOpen(false);
    setDeleteTargetId(null);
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
            rowKey="platformIndex"
            columns={columns}
            loading={isLoading}
            data={socials}
            pageSize={10}
          />
        </div>
      </div>

      {/* delete confirm dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleCancelDelete}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title" className="!text-right">
          تایید حذف
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            id="delete-dialog-description"
            className="!text-right"
          >
            آیا از حذف این شبکه اجتماعی اطمینان دارید؟
            <br />
            این عمل قابل بازگشت نیست.
          </DialogContentText>
        </DialogContent>
        <DialogActions className="!p-4 !gap-2">
          <Button
            onClick={handleCancelDelete}
            color="inherit"
            disabled={isDeleting}
          >
            لغو
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
            disabled={isDeleting}
            autoFocus
          >
            {isDeleting ? "در حال حذف..." : "حذف"}
          </Button>
        </DialogActions>
      </Dialog>

      {isOpenAddSocialModal && (
        <AddSocialMediaModal
          onClose={() => {
            setOpenAddSocialModal(false);
            fetchAll();
          }}
          centerId={workPlace?.centerId}
        />
      )}
    </>
  );
};

export default SocialMedia;
