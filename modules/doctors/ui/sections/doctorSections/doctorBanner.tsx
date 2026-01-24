import Image from "next/image";

interface DoctorBannerProps {
  fullName: string;
  picture: string | null;
  expertise: string | null;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const DoctorBanner = ({
  fullName,
  picture,
  expertise,
}: DoctorBannerProps) => {
  return (
    <section className="py-10 px-5 md:py-24 md:px-20 rounded-lg bg-primary">
      <div className="flex items-center gap-6">
        <div className="relative size-20 md:size-44 rounded-sm overflow-hidden">
          <Image
            priority
            loading="eager"
            fill
            src={picture ? BASE_URL + picture : "/images/noProfile.png"}
            alt="docPic"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            unoptimized
          />
        </div>

        <div className="space-y-2">
          <h1 className="text-gray-50 text-xl md:text-3xl">{fullName}</h1>

          <p className="text-gray-300">{expertise}</p>
        </div>
      </div>
    </section>
  );
};
