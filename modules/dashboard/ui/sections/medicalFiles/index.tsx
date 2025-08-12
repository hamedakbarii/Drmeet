"use client";

import { useMedicalFilesCtx } from "../../context/medicalFiles";
import { PreviewContent } from "./previewContent";
import { Table } from "./table";

export const MedicalFiles = () => {
  const {
    states: { selectedRecord },
  } = useMedicalFilesCtx();

  return (
    <section className="space-y-1 h-full">
      <Table />
      
      {selectedRecord && <PreviewContent />}
    </section>
  );
};
