import { QAProvider } from "../context/qa";
import { QASection } from "../sections/qa";

export const QAView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <QAProvider>
        <QASection />
      </QAProvider>
    </main>
  );
};
