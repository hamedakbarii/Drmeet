import { toJalaliDate } from "@/lib/toJalaliDate";

import { doctors } from "@/constants/fakeData";
import { ButtonUI } from "@/components/ui/buttonUI";

interface VisitInfoProps {
  doctor: (typeof doctors)[number];
}

export const VisitInfo = ({ doctor }: VisitInfoProps) => {
  const { dayName, year, monthName, hour, minute, day } = toJalaliDate(
    doctor.freeDate
  );

  return (
    <section>
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">نزدیک ترین نوبت برای مراجعه</p>
        <h1 className="text-2xl font-semibold">{`${dayName} ${(+day).toLocaleString(
          "fa-IR"
        )} ${monthName} ${year} - ${hour}:${minute}`}</h1>
        <p className="text-lg text-gray-700">
          {`میانگین زمان انتظار تا ویزیت : ${doctor.averageWaitingTime.toLocaleString(
            "fa-IR"
          )} دقیقه`}
        </p>

        <ButtonUI className="!bg-green-600 hover:!bg-green-500 !text-base !px-4 !py-2 !rounded-xl !mt-5">
          دریافت نوبت
        </ButtonUI>
      </div>
    </section>
  );
};
