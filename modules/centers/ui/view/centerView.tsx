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

      <footer className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="grid gap-8 p-6 md:grid-cols-3">
          {/* اطلاعات تماس */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900 border-b pb-2">
              اطلاعات تماس
            </h3>

            <div className="space-y-2 text-sm text-gray-600">
              <div className="text-sm flex gap-2">
                <MapPin size={15} />
                <p>{centerData.center.address || "-"}</p>
              </div>
              <div className="text-sm flex gap-2">
                <Phone size={15} />
                <p>{centerData.center.phone || "-"}</p>
              </div>
              <div className="text-sm flex gap-2">
                <Phone size={15} />
                <p>{centerData.center.phoneNumber || "-"}</p>
              </div>
              <div className="text-sm flex gap-2">
                <Mail size={15} />
                <p>{centerData.center.email || "-"}</p>
              </div>
            </div>
          </div>

          {/* اطلاعات مرکز */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900 border-b pb-2">
              اطلاعات مرکز
            </h3>

            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex gap-2">
                <Globe size={15} />
                <p>{`${centerData.center.webSite}`}</p>
              </div>
              <div className="flex gap-2">
                <ICONS.File size={15} />
                <p>{`${centerData.center.faxNumber}`}</p>
              </div>
              <div className="flex gap-2">
                <Building2 size={15} />
                <p>{`${centerData.center.dateOfEstablishment}`}</p>
              </div>
            </div>
          </div>

          {/* لوگو */}
          <div className="flex flex-col items-center justify-center gap-3">
            <img
              src="/images/logo.png"
              alt="logo"
              width={90}
              className="object-contain"
            />

            <span className="text-sm text-gray-500">
              {centerData.center.name}
            </span>
          </div>
        </div>

        {/* copyright */}
        <div className="border-t bg-gray-50 px-6 py-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} تمامی حقوق محفوظ است.
        </div>
      </footer>
    </div>
  );
};
