import { ReceptionRecordsSection } from "../sections/receptionRecords";
import { ReceptionRecordsProvider } from "../context/receptionRecord";

export const ReceptionRecordsView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <ReceptionRecordsProvider>
        <ReceptionRecordsSection />
      </ReceptionRecordsProvider>
    </main>
  );
};
