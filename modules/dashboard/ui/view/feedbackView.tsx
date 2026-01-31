import { FeedbackProvider } from "../context/feedback";
import { FeedbackSection } from "../sections/feedback";

export const FeedbackView = () => {
  return (
    <main className="h-5/6">
      <FeedbackProvider>
        <FeedbackSection />
      </FeedbackProvider>
    </main>
  );
};
