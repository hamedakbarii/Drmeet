import { Suspense } from "react";
import Link from "next/link";

import { getDoctors } from "@/modules/doctors/services";

import { PaginationUI } from "@/common/ui/paginationUI";
import { SearchField } from "@/common/ui/searchField";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { DoctorItem } from "../components/doctorItem";

import { ICONS } from "@/constants/icons";
import { OrderByType } from "@/constants/enums";

interface PatientDashboardViewProps {
  name?: string;
  pageNumber?: string;
}

export const PatientDashboardView = async ({
  name,
  pageNumber,
}: PatientDashboardViewProps) => {
  const data = await getDoctors({
    Name: name,
    OrderByType: OrderByType.Random,
    PageNumber: +(pageNumber || 1),
    PageSize: 15,
  });

  if (!data)
    return (
      <main className="space-y-5 h-5/6 flex items-center justify-center">
        مشکلی پیش آمده بعداً تلاش کنید
      </main>
    );

  const doctors = data;

  return (
    <main className="h-full lg:h-5/6 min-h-0 flex flex-col space-y-3 sm:space-y-5">
      <div className="w-full flex items-center justify-center gap-2 shrink-0">
        <div className="w-full md:max-w-xl">
          <Suspense fallback={<p>Loading....</p>}>
            <SearchField
              placeholder="نام پزشک مورد نظر را وارد کنید"
              queryKey="name"
            />
          </Suspense>
        </div>
        <Link href={"/doctors"}>
          <TooltipUI title="جستجوی پیشرفته">
            <ButtonUI className="!py-2 !min-w-fit !h-full" color="inherit">
              <ICONS.Filter className="size-4.5" />
            </ButtonUI>
          </TooltipUI>
        </Link>
      </div>
      {doctors.list.length === 0 ? (
        <div className="flex items-center justify-center h-full flex-1">
          پزشکی یافت نشد
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 min-h-0 flex-1 overflow-y-auto auto-rows-min">
            {doctors.list.map((d) => (
              <DoctorItem key={d.id} doctor={d} />
            ))}
          </div>
          <div className="flex items-center justify-center shrink-0">
            <PaginationUI pagination={doctors.pagination} />
          </div>
        </>
      )}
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
