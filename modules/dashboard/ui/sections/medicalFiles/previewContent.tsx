"use client";

import { useState } from "react";

import { DialogUI } from "@/common/ui/dialogUI";

import { useMedicalFilesCtx } from "../../context/medicalFiles";

import { FileExtention } from "@/constants/enums/fileExtention";
import { ICONS } from "@/constants/icons";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const PreviewContent = () => {
  const {
    states: { selectedRecord },
    actions: { setSelectedRecord },
  } = useMedicalFilesCtx();

  const [isLoading, setIsLoading] = useState(true);

  if (!selectedRecord) return null;

  const handleClose = () => {
    setIsLoading(true);
    setSelectedRecord(null);
  };

  const isPDF = selectedRecord.fileExtension === FileExtention.PDF;
  const url = BASE_URL + selectedRecord.file;
  const viewerUrl = isPDF
    ? `https://docs.google.com/gview?url=${encodeURIComponent(
        url
      )}&embedded=true`
    : url;

  return (
    <DialogUI open onClose={handleClose} maxWidth="sm" title="پیش نمایش">
      <div className="relative size-full flex items-center justify-center bg-gray-50">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-white/80 z-10">
            <p className="text-gray-600">در حال آماده سازی...</p>
            <ICONS.Loader className="size-6 animate-spin text-gray-600" />
          </div>
        )}

        {isPDF ? (
          <iframe
            className="size-full rounded-md border border-gray-200"
            title="PDF Preview"
            src={viewerUrl}
            onLoad={() => setIsLoading(false)}
          />
        ) : (
          <img
            className="size-full object-contain rounded-md"
            src={url}
            alt="Medical_File_Image"
            onLoad={() => setIsLoading(false)}
            onError={(e) => {
              setIsLoading(false);
              e.currentTarget.src = "/images/noImage.png";
            }}
          />
        )}
      </div>
    </DialogUI>
  );
};
