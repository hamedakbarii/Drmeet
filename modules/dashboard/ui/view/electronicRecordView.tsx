import { ElectronicRecordProvider } from "../context/electronic-record";
import { ElectronicRecordSection } from "../sections/electronic-record";

export const ElectronicRecordView = () => {
  return (
    <main className="space-y-1 h-5/6 py-2">
      <ElectronicRecordProvider>
        <ElectronicRecordSection />
      </ElectronicRecordProvider>
    </main>
  );
};
