import Image from "next/image";
import Link from "next/link";

interface CategoryCardProps {
  title: string;
  imageSrc: string;
  href?: string;
  alt: string;
}

export const CategoryCard = ({
  title,
  imageSrc,
  href,
  alt,
}: CategoryCardProps) => {
  return (
    <Link
      href={href ?? ""}
      className="p-10 space-y-2 shadow-lg border border-gray-100 bg-[#f4f5f7] rounded-xl hover:bg-secondary/30 transition-colors duration-200 flex flex-col items-center justify-center gap-3"
    >
      <div className="relative size-12">
        <Image
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          fill
          src={imageSrc}
          alt={alt}
        />
      </div>
      <p>{title}</p>
    </Link>
  );
};
