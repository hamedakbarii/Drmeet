import Image from "next/image";

interface CenterBannerProps {
  name: string;
  picture: string | null;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const CenterBanner = ({ name, picture }: CenterBannerProps) => {
  return (
    <section className="size-full py-10 px-5 sm:py-20 sm:px-20 rounded-sm bg-primary">
      <div className="flex items-center gap-6">
        <div className="relative size-20 sm:size-44 rounded-sm overflow-hidden">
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

        <h1 className="text-gray-50 text-xl sm:text-3xl">{name}</h1>
      </div>
    </section>
  );
};
