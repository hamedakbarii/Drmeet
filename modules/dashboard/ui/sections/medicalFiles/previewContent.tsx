import { DialogUI } from "@/common/ui/dialogUI";

import { useMedicalFilesCtx } from "../../context/medicalFiles";

import { FileExtention } from "@/constants/enums/fileExtention";

export const PreviewContent = () => {
  const {
    states: { selectedRecord },
    actions: { setSelectedRecord },
  } = useMedicalFilesCtx();

  if (!selectedRecord) return null;

  const isPDF = selectedRecord.fileExtension === FileExtention.PDF;
  const url =
    process.env.NEXT_PUBLIC_BASE_URL_DRMEET!.replace(/\/api\/?$/, "") +
    selectedRecord.file;

  return (
    <DialogUI
      open
      onClose={() => setSelectedRecord(null)}
      maxWidth={isPDF ? "md" : "sm"}
      title="پیش نمایش"
    >
      <div className="size-full">
        {isPDF ? (
          <div className="size-full flex flex-col justify-center items-center gap-2">
            <iframe className="size-full" title="نمایش" src={url} />
          </div>
        ) : (
          <div className="relative size-full rounded-sm overflow-hidden">
            <img className="size-full" src={url} alt="Medical_File_Image" />
          </div>
        )}
      </div>
    </DialogUI>
  );
};
