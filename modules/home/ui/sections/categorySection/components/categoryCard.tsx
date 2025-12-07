import Link from "next/link";

interface CategoryCardProps {
  title: string;
  imageSrc: string;
  href?: string;
}

export const CategoryCard = ({ title, imageSrc, href }: CategoryCardProps) => {
  return (
    <Link
      href={href ?? ""}
      className="p-10 space-y-2 shadow-lg border border-gray-100 bg-[#f4f5f7] rounded-xl hover:bg-secondary/30 transition-colors duration-200 flex flex-col items-center justify-center gap-3"
    >
      <div className="relative size-12">
        <div
          className="flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
          dangerouslySetInnerHTML={{
            __html: imageSrc,
          }}
        />
      </div>
      <p>{title}</p>
    </Link>
  );
};
