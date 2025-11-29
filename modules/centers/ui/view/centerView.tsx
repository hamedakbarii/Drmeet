import { CenterInfo } from "../sections/center/centerInfo";
import { CenterSliderSection } from "../sections/center/centerSliderSection";
import { CenterFeatures } from "../sections/center/centerFeatures";
import { CenterBanner } from "../sections/center/centerBanner";

import { IGetCenterByIdResponse } from "../../services/models/IGetCenterByIdResponse";

interface CenterViewProps {
  centerData: IGetCenterByIdResponse;
  doctorId?: string;
  departmentId?: string;
  serviceId?: string;
}

export const CenterView = ({
  centerData,
  doctorId,
  departmentId,
  serviceId,
}: CenterViewProps) => {
  return (
    <div className="px-5 md:px-10 space-y-7 pb-5">
      {(centerData.picture || []).length > 0 ? (
        <CenterSliderSection pictures={centerData.picture} />
      ) : (
        <CenterBanner
          name={centerData.center.name}
          picture={centerData.center.mainPicture}
        />
      )}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <section className="col-span-1 lg:col-span-2 h-full max-h-fit space-y-16 lg:space-y-24">
          <CenterInfo centerData={centerData} />
        </section>
        <section className="col-span-1 h-full max-h-fit space-y-5">
          <CenterFeatures
            centerData={centerData}
            doctorId={doctorId}
            departmentId={departmentId}
            serviceId={serviceId}
          />
        </section>
      </div>
    </div>
  );
};
