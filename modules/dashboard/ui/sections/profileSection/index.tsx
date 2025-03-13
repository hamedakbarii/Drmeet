import { CardProvider } from "./context";

import { Summary } from "../../components/summary";

export const ProfileSection = () => {
  return (
    <div className="flex flex-1 items-center justify-start px-4 py-2">
      {/* Info Cards section */}
      <section className="w-full">
        <CardProvider>
          <Summary />
        </CardProvider>
      </section>
      {/* Line Chart Section */}
    </div>
  );
};
