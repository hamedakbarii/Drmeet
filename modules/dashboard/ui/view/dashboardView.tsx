import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { Summary } from "@/modules/dashboard/ui/components/summary";
import { PatientAppointments } from "@/modules/dashboard/ui/components/patientAppointments";

export const DashboardView = () => {
  return (
    <main className="space-y-5">
      {/* Info Cards section */}
      <section className="w-full">
        <Suspense fallback={<p>Loading....</p>}>
          <ErrorBoundary fallback={<p>Error...</p>}>
            <Summary />
          </ErrorBoundary>
        </Suspense>
      </section>
      <section className="w-full">
        <PatientAppointments />
      </section>
    </main>
  );
};
