"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { deleteExpertise, deleteMedicalFile } from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useMedicalFilesCtx } from "../../context/medicalFiles";
import AddMedicalFile from "./addMedicalFile";

import { ICONS } from "@/constants/icons";
import { PreviewContent } from "./previewContent";

export const Actions = () => {
  const {
    states: { isLoading, selectedRecord, preview },
    actions: { setSelectedRecord },
    handlers: { getMedicalFiles },
  } = useMedicalFilesCtx();
  const confirm = useConfirm();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });

  const handleRemove = async () => {
    if (!selectedRecord) return;

    await confirm({
      description: "آیا از حذف این تخصص مطمئنید؟",
    }).then(async () => {
      const res = await deleteMedicalFile({
        MedicalFileId: selectedRecord.id,
      });
      if (!res) return;

      const { message } = res;
      toast.success(message);
      getMedicalFiles();
      setSelectedRecord(null);
    });
  };

  const actionButtons = [
    {
      label: "افزودن",
      icon: (
        <ICONS.Add className={cn("size-5", !isLoading && "text-green-600")} />
      ),
      onClick: () => setActions((prev) => ({ ...prev, add: true })),
      disabled: isLoading,
    },
    // {
    //   label: "ویرایش",
    //   icon: (
    //     <ICONS.Edit
    //       className={cn(
    //         "size-5",
    //         selectedRecord && !isLoading && "text-sky-600"
    //       )}
    //     />
    //   ),
    //   onClick: () => {
    //     setActions((prev) => ({ ...prev, edit: true }));
    //     // getExpertise();
    //   },
    //   disabled: !selectedRecord || isLoading,
    // },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedRecord && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedRecord || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: getMedicalFiles,
      disabled: isLoading,
    },
  ];

  return (
    <div className="flex items-center gap-2">
      {actionButtons.map((a) => (
        <ButtonUI
          key={a.label}
          disabled={a.disabled}
          onClick={a.onClick}
          className="!min-w-fit !p-1.5 !bg-transparent disabled:!bg-gray-300/50 opacity-60 hover:opacity-100 !border !border-gray-300 !shadow-sm"
        >
          <TooltipUI title={a.label} placement="bottom">
            {a.icon}
          </TooltipUI>
        </ButtonUI>
      ))}

      {actions.add && (
        <AddMedicalFile
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedRecord(null);
          }}
        />
      )}

      {/* {actions.edit && expertise && (
        <EditExpertise
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedRecord(null);
            setExpertise(null);
          }}
        />
      )} */}
      {preview && selectedRecord && <PreviewContent />}
    </div>
  );
};
