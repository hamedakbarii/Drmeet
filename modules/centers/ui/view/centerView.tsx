import Image from "next/image";

import { CenterInfo } from "../sections/center/centerInfo";

import { IGetCenterByIdResponse } from "../../services/models/IGetCenterByIdResponse";

interface CenterViewProps {
  center: IGetCenterByIdResponse;
}

export const CenterView = ({ center }: CenterViewProps) => {
  return (
    <div className="p-3 flex flex-col justify-center mx-auto w-full max-w-7xl gap-3">
      <div className="relative w-full h-[400px]">
        <Image
          fill
          src={
            center.mainPicture
              ? "data:image/png;base64," + center.mainPicture
              : "/images/noImage.png"
          }
          alt={center.name}
        />
      </div>

      <CenterInfo center={center} />
    </div>
  );
};
