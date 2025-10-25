import moment from "jalali-moment";
import { Link } from "@mui/material";

import { toJalaliDate } from "@/lib/toJalaliDate";
import { getDoctorVisitInfo } from "@/modules/dashboard/services";

import { ButtonUI } from "@/common/ui/buttonUI";
import { CalendarUI } from "@/common/ui/calendarUI";

import DoctorDepartmentsButton from "./doctorDepartmentsButton";

import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";
import { ReserveTime } from "@/modules/doctors/ui/components/reserveTime";

interface DoctorVisitInfoProps {
  centerId: number;
  doctorId: string;
  departments: IGetCenterByIdResponse["centerDoctors"][number]["departmentsInfo"];
  departmentId?: string;
}

const VISIT_INFO_DAYS_COUNT = 30;

export const DoctorVisitInfo = async ({
  centerId,
  doctorId,
  departments,
  departmentId,
}: DoctorVisitInfoProps) => {
  if (!departmentId)
    return (
      <div className="space-y-5">
        <h3 className="text-lg text-slate-700 font-semibold text-center">
          بخش
        </h3>
        <DoctorDepartmentsButton
          activeDepartment={departmentId}
          departments={departments}
        />
      </div>
    );

  const visitInfo = await getDoctorVisitInfo({
    CenterId: centerId,
    DoctorId: +doctorId,
    DepartmentId: +departmentId,
    NextDay: VISIT_INFO_DAYS_COUNT,
  });

  const appointmentDate = visitInfo
    ? toJalaliDate(visitInfo.appointment.nextAppointment || new Date())
    : null;

  return (
    <div className="space-y-5">
      <div className="space-y-5">
        <h3 className="text-lg text-slate-700 font-semibold text-center">
          بخش
        </h3>
        <DoctorDepartmentsButton
          activeDepartment={departmentId}
          departments={departments}
        />
      </div>

      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">نزدیک ترین نوبت برای مراجعه</p>
        {appointmentDate && (
          <h1 className="text-2xl font-semibold">{`${
            appointmentDate.dayName
          } ${(+appointmentDate.day).toLocaleString("fa-IR")} ${
            appointmentDate.monthName
          } ${appointmentDate.year} - ${appointmentDate.hour}:${
            appointmentDate.minute
          }`}</h1>
        )}
        <p className="text-lg text-gray-700">
          {`میانگین زمان انتظار تا ویزیت : ${(5).toLocaleString(
            "fa-IR"
          )} دقیقه`}
        </p>

        <ReserveTime doctorId={+doctorId} />
      </div>
      <div className="flex flex-col items-center justify-center">
        <h3 className="text-lg text-slate-700 font-semibold text-center">
          شیفت های پزشک
        </h3>
        <CalendarUI
          value={null}
          highLightedDays={visitInfo?.shifts.map((s) =>
            moment(s.date, "YYYY-MM-DD").locale("fa").format("YYYY-MM-DD")
          )}
        />
      </div>
      <div className="rounded-xl px-14 py-10 bg-gray-100 text-center space-y-2">
        <div className="text-lg text-gray-500 flex items-center justify-between">
          <h3>مبلغ مشاوره متنی</h3>
          <p className="font-semibold text-slate-700">
            {`${visitInfo?.textConsulation.price.toLocaleString("fa")} ريال`}
          </p>
        </div>
        {visitInfo?.textConsulation?.isAvailable ? (
          <Link href={`/chat/${doctorId}`}>
            <ButtonUI className="!bg-sky-600 hover:!bg-sky-500 !text-sm !p-3 !rounded-xl !mt-5">
              مشاوره متنی
            </ButtonUI>
          </Link>
        ) : (
          <ButtonUI
            disabled
            className="!bg-sky-600 hover:!bg-sky-500 disabled:!bg-sky-600/30 !cursor-not-allowed !text-sm !p-3 !rounded-xl !mt-5"
          >
            مشاوره متنی
          </ButtonUI>
        )}
      </div>
      {visitInfo?.callConsulation && (
        <div className="rounded-xl px-14 py-10 bg-gray-100 text-center space-y-2">
          <div className="text-lg text-gray-500 flex items-center justify-between">
            <h3>مبلغ مشاوره تلفنی</h3>
            <p className="font-semibold text-slate-700">
              {visitInfo.callConsulation
                ? `${visitInfo.callConsulation?.price.toLocaleString(
                    "fa-IR"
                  )} ريال`
                : "نا مشخص"}
            </p>
          </div>
          {visitInfo.callConsulation?.isAvailable ? (
            <Link href={`/chat/${doctorId}`}>
              <ButtonUI className="!bg-pink-600 hover:!bg-pink-500 !text-sm !p-3 !rounded-xl !mt-5">
                مشاوره تلفنی
              </ButtonUI>
            </Link>
          ) : (
            <ButtonUI
              disabled
              className="!bg-pink-600 hover:!bg-pink-500 disabled:!bg-pink-600/30 disabled:!cursor-not-allowed !text-sm !p-3 !rounded-xl !mt-5"
            >
              مشاوره تلفنی
            </ButtonUI>
          )}
        </div>
      )}
    </div>
  );
};
