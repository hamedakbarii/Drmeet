import { ReceptionRecordsSection } from "../sections/receptionRecords";
import { ReceptionRecordsProvider } from "../context/receptionRecord";

export const ReceptionRecordsView = () => {
  return (
    <main className="h-5/6 space-y-1 py-2">
      <ReceptionRecordsProvider>
        <ReceptionRecordsSection />
      </ReceptionRecordsProvider>
    </main>
  );
};
