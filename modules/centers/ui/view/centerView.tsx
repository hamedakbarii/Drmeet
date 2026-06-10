import { CenterInfo } from "../sections/center/centerInfo";
import { CenterSliderSection } from "../sections/center/centerSliderSection";
import { CenterFeatures } from "../sections/center/centerFeatures";

import { IGetCenterByIdResponse } from "../../services/models/IGetCenterByIdResponse";
import { Building2, Globe, Mail, MapPin, Phone } from "lucide-react";
import { ICONS } from "@/constants/icons";

interface CenterViewProps {
  centerData: IGetCenterByIdResponse;
  doctorId?: string;
}

export const CenterView = ({ centerData, doctorId }: CenterViewProps) => {
  return (
    <div className="px-5 md:px-10 space-y-7 pb-5">
      <CenterSliderSection
        name={centerData.center.name}
        mainPicture={centerData.center.mainPicture}
        sliders={centerData.centerSliders}
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <section className="col-span-1 lg:col-span-2 h-full max-h-fit space-y-16 lg:space-y-32">
          <CenterInfo centerData={centerData} />
        </section>
        <section className="col-span-1 h-full max-h-fit space-y-5">
          <CenterFeatures centerData={centerData} doctorId={doctorId} />
        </section>
      </div>

      <footer className="relative mt-20 rounded-2xl bg-white shadow-xl overflow-hidden border border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50 opacity-60"></div>

        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-400/10 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <div className="grid gap-10 p-8 md:grid-cols-3">
            {/* اطلاعات تماس */}
            <div className="space-y-4 group">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full"></div>
                <h3 className="text-lg font-bold text-gray-800">
                  اطلاعات تماس
                </h3>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3 text-gray-600 transition-all hover:text-blue-600 hover:translate-x-1">
                  <MapPin size={18} className="text-blue-500 shrink-0 mt-0.5" />
                  <p>{centerData.center.address || "-"}</p>
                </div>
                <div className="flex items-center gap-3 text-gray-600 transition-all hover:text-blue-600 hover:translate-x-1">
                  <Phone size={18} className="text-blue-500 shrink-0" />
                  <p>{centerData.center.phone || "-"}</p>
                </div>
                <div className="flex items-center gap-3 text-gray-600 transition-all hover:text-blue-600 hover:translate-x-1">
                  <Phone size={18} className="text-blue-500 shrink-0" />
                  <p>{centerData.center.phoneNumber || "-"}</p>
                </div>
                <div className="flex items-center gap-3 text-gray-600 transition-all hover:text-blue-600 hover:translate-x-1">
                  <Mail size={18} className="text-blue-500 shrink-0" />
                  <p className="break-all">{centerData.center.email || "-"}</p>
                </div>
              </div>
            </div>

            {/* اطلاعات مرکز */}
            <div className="space-y-4 group">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full"></div>
                <h3 className="text-lg font-bold text-gray-800">
                  اطلاعات مرکز
                </h3>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-gray-600 transition-all hover:text-blue-600 hover:translate-x-1">
                  <Globe size={18} className="text-blue-500 shrink-0" />
                  <p className="break-all">
                    {centerData.center.webSite || "-"}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-gray-600 transition-all hover:text-blue-600 hover:translate-x-1">
                  <ICONS.File size={18} className="text-blue-500 shrink-0" />
                  <p>{centerData.center.faxNumber || "-"}</p>
                </div>
                <div className="flex items-center gap-3 text-gray-600 transition-all hover:text-blue-600 hover:translate-x-1">
                  <Building2 size={18} className="text-blue-500 shrink-0" />
                  <p>{centerData.center.dateOfEstablishment || "-"}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-xl scale-110"></div>
                <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-2xl shadow-md">
                  <img
                    src="/images/logo.png"
                    alt="logo"
                    width={100}
                    className="object-contain transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </div>

              <div className="text-center">
                <span className="text-sm font-medium text-gray-700 bg-gray-100/80 px-4 py-1.5 rounded-full backdrop-blur-sm">
                  {centerData.center.name}
                </span>
              </div>
            </div>
          </div>

          <div className="relative border-t border-gray-200/80 bg-gradient-to-r from-gray-50 via-white to-gray-50 px-8 py-5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs">
              <div className="flex items-center justify-center w-full gap-2 text-gray-500">
                <span>© {new Date().getFullYear()}</span>
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                <span>تمامی حقوق محفوظ است</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
