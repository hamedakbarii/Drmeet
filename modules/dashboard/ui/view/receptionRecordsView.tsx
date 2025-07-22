"use client";

import { ReceptionRecords } from "../sections/receptionRecords";
import { Filter } from "../sections/receptionRecords/filter";
import { ReceptionRecordsProvider } from "../context/receptionRecord";

export const ReceptionRecordsView = () => {
  return (
    <div className="h-[700px] space-y-3 py-2">
      <ReceptionRecordsProvider>
        <Filter />
        <ReceptionRecords />
      </ReceptionRecordsProvider>
    </div>
  );
};
