import { QAProvider } from "../context/qa";
import { QASection } from "../sections/qa";

export const QAView = () => {
  return (
    <main className="h-5/6">
      <QAProvider>
        <QASection />
      </QAProvider>
    </main>
  );
};
