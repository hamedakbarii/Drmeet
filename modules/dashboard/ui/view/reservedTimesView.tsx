import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { PatientAppointments } from "../components/patientAppointments";
import { SearchDesktop } from "../sections/searchSection/searchDesktop";
import { SearchMobile } from "../sections/searchSection/searchMobile";

export const ReservedTimesView = () => {
  return (
    <div className="space-y-5 py-2">
      {/* TODO: Add proper loading */}
      <Suspense fallback={<p>loading...</p>}>
        <ErrorBoundary fallback={<p>Error...</p>}>
          <div className="hidden lg:block">
            <SearchDesktop />
          </div>
          <div className="lg:hidden">
            <SearchMobile />
          </div>
        </ErrorBoundary>
      </Suspense>
      <PatientAppointments />
    </div>
  );
};
