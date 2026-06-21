import { Users } from "lucide-react";
import { DoctorCard } from "./doctorCard";
import { Suspense } from "react";
import { ICONS } from "@/constants/icons";
import { DoctorVisitInfo } from "./doctorVisitInfo";
import { TextFieldUI } from "@/common/ui/textFieldUI";

interface centerDoctorsProps {
  centerData: any;
  doctorId: any;
}

const Doctors = ({ centerData, doctorId }: centerDoctorsProps) => {
  const generateCenterDoctorOptions = () => {
    if (!centerData.centerDoctors) return [];
    const doctors = centerData.centerDoctors;
    return doctors.map((d: any) => ({
      label: d.fullName,
      value: d.id,
      picture: d.picture,
    }));
  };

  return (
    <div>
      <section className="container mx-auto px-4 py-28 xl:relative">
        <div className="flex gap-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              پزشکان مرکز
            </h2>
          </div>

          <div className="flex">
            <TextFieldUI label="بخش" fullWidth />
          </div>
        </div>

        <div className="w-full flex flex-col lg:flex-row gap-4">
          <div className="w-full h-[320px] overflow-auto">
            <div className="bg-white rounded-3xl p-6 border border-slate-100 h-full w-full">
              {centerData.centerDoctors.length > 0 ? (
                <DoctorCard doctors={centerData.centerDoctors} />
              ) : (
                <div className="text-center py-12">
                  <Users size={48} className="text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">
                    پزشکی برای این مرکز ثبت نشده است
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="w-full xl:w-[35%] xl:absolute xl:top-15 xl:left-15">
            <div className="bg-gradient-to-br xl:h-[450px] from-blue-50 to-indigo-50 rounded-3xl p-6 border border-blue-100 sticky top-24">
              <Suspense
                fallback={
                  <div className="flex items-center justify-center gap-2 py-8">
                    <ICONS.Loader className="size-6 animate-spin text-blue-500" />
                    <p className="text-sm text-slate-600">
                      در حال دریافت اطلاعات...
                    </p>
                  </div>
                }
              >
                <DoctorVisitInfo
                  centerId={centerData.center.id}
                  selectedDoctorId={doctorId}
                  centerDoctorOptions={generateCenterDoctorOptions()}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Doctors;
