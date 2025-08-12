"use client";

import { Table } from "./table";
import { ReceptionRecordDetail } from "./receptionRecordDetail";
import { useReceptionRecordsCtx } from "../../context/receptionRecord";

export const ReceptionRecords = () => {
  const {
    states: { selectedRecord, receptionDetails },
  } = useReceptionRecordsCtx();
  return (
    <section className="space-y-1 h-full">
      <Table />

      {selectedRecord && receptionDetails && <ReceptionRecordDetail />}
    </section>
  );
};
