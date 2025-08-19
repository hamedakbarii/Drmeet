import { getDoctors } from "@/modules/doctors/services";

import { DoctorItem } from "../components/doctorItem";
import { PaginationUI } from "@/common/ui/paginationUI";

interface PatientDashboardViewProps {
  pageNumber?: string;
}

export const PatientDashboardView = async ({
  pageNumber,
}: PatientDashboardViewProps) => {
  const res = await getDoctors({
    PageNumber: +(pageNumber || 1),
    PageSize: 10,
  });

  if (!res || !res.data)
    return (
      <main className="flex items-center justify-center h-11/12 space-y-5">
        پزشکی یافت نشد
      </main>
    );

  const doctors = res.data;

  return (
    <main className="h-full lg:h-11/12 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 h-[770px] overflow-y-auto">
        {doctors.list.map((d) => (
          <DoctorItem key={d.id} doctor={d} />
        ))}
      </div>
      <div className="flex items-center justify-center">
        <PaginationUI pagination={doctors.pagination} />
      </div>
    </main>
  );
};
/* Info Cards section */
/* <section className="w-full">
    <Suspense fallback={<p>Loading....</p>}>
      <ErrorBoundary fallback={<p>Error...</p>}>
        <Summary />
      </ErrorBoundary>
    </Suspense>
  </section>
  <section className="w-full h-[450px]">
    <ReceptionRecordsProvider>
      <ReceptionRecords />
    </ReceptionRecordsProvider>
  </section> */
