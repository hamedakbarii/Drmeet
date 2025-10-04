import { CenterInfo } from "../sections/center/centerInfo";
import { CenterSliderSection } from "../sections/center/centerSliderSection";
import { CenterFeatures } from "../sections/center/centerFeatures";
import { CenterBanner } from "../sections/center/centerBanner";

import { IGetCenterByIdResponse } from "../../services/models/IGetCenterByIdResponse";

interface CenterViewProps {
  center: IGetCenterByIdResponse;
}

export const CenterView = ({ center }: CenterViewProps) => {
  return (
    <div className="px-5 md:px-10 space-y-7 pb-5">
      {/* TODO: Receive the center slider and display them */}
      {(center.picture || []).length > 0 ? (
        <CenterSliderSection pictures={center.picture} />
      ) : (
        <CenterBanner name={center.name} picture={center.mainPicture} />
      )}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <section className="col-span-1 lg:col-span-2 h-full max-h-fit space-y-10">
          <CenterInfo center={center} />
        </section>
        <section className="col-span-1 h-full max-h-fit space-y-5">
          <CenterFeatures center={center} />
        </section>
      </div>
    </div>
  );
};
