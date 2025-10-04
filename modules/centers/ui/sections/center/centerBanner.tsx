import Image from "next/image";

interface CenterBannerProps {
  name: string;
  picture: string | null;
}
export const CenterBanner = ({ name, picture }: CenterBannerProps) => {
  return (
    <section className="py-10 px-5 md:py-32 md:px-20 rounded-sm bg-secondary">
      <div className="flex items-center gap-6">
        <div className="relative size-20 md:size-44 rounded-sm overflow-hidden">
          <Image
            priority
            loading="eager"
            fill
            src={
              picture
                ? "data:image/png;base64," + picture
                : "/images/noProfile.png"
            }
            alt="docPic"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          />
        </div>

        <h1 className="text-gray-50 text-xl md:text-3xl">{name}</h1>
      </div>
    </section>
  );
};
