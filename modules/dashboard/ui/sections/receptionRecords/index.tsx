"use client";

// import { useReceptionRecordsCtx } from "../../context/receptionRecord";
import { Table } from "./table";
import { Filter } from "./filter";
// import { ReceptionRecordDetail } from "./receptionRecordDetail";

export const ReceptionRecordsSection = () => {
  // const {
  //   states: { selectedRecord, receptionDetails },
  // } = useReceptionRecordsCtx();
  return (
    <section className="space-y-1 h-full">
      <Filter />
      <Table />
      {/* {selectedRecord && receptionDetails && <ReceptionRecordDetail />} */}
    </section>
  );
};
