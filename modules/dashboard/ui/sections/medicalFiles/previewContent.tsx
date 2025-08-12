import Image from "next/image";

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

  return (
    <DialogUI
      open={!!selectedRecord}
      onClose={() => setSelectedRecord(null)}
      maxWidth={isPDF ? "md" : "sm"}
    >
      <div className="w-full">
        {isPDF ? (
          <div className="w-full h-full flex flex-col justify-center items-center gap-2">
            <iframe
              className="w-full h-full"
              title="نمایش"
              src={`data:application/pdf;base64,` + selectedRecord.file}
            />
          </div>
        ) : (
          <div className="relative w-full h-96 rounded-sm overflow-hidden">
            <Image
              fill
              src={"data:image/png;base64," + selectedRecord.file}
              alt="Medical_File_Image"
            />
          </div>
        )}
      </div>
    </DialogUI>
  );
};
