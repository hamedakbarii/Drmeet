"use client";

import { ReceptionRecords } from "../sections/receptionRecords";
import { Filter } from "../sections/receptionRecords/filter";
import { ReceptionRecordsProvider } from "../context/receptionRecord";

export const ReceptionRecordsView = () => {
  return (
    <main className="h-5/6 space-y-1 py-2">
      <ReceptionRecordsProvider>
        <Filter />
        <ReceptionRecords />
      </ReceptionRecordsProvider>
    </main>
  );
};
