import { CenterInfo } from "../sections/center/centerInfo";
import { CenterSliderSection } from "../sections/center/centerSliderSection";
import { CenterFeatures } from "../sections/center/centerFeatures";

import { IGetCenterByIdResponse } from "../../services/models/IGetCenterByIdResponse";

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

      <footer className="min-h-56 border border-gray-200 roundesm bg-gradient-to-r from-gray-50 to-gray-100 p-4">
        <span>{`آدرس: ${centerData.center.address}`}</span>
      </footer>
    </div>
  );
};
