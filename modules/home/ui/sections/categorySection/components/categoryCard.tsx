import Link from "next/link";

interface CategoryCardProps {
  title: string;
  imageSrc: string;
  href?: string;
}

const getSvgMarkup = (raw: string) => {
  const svg = raw?.trim();
  if (!svg?.toLowerCase().startsWith("<svg")) return null;

  const hasViewBox = /\bviewBox\s*=/.test(svg);
  const widthMatch = svg.match(/\bwidth="([\d.]+)"/i);
  const heightMatch = svg.match(/\bheight="([\d.]+)"/i);

  let normalized = svg;
  if (!hasViewBox && widthMatch && heightMatch) {
    normalized = normalized.replace(
      /<svg\b/i,
      `<svg viewBox="0 0 ${widthMatch[1]} ${heightMatch[1]}"`,
    );
  }

  normalized = normalized
    .replace(/\swidth="[^"]*"/i, ' width="100%"')
    .replace(/\sheight="[^"]*"/i, ' height="100%"');

  return normalized;
};

export const CategoryCard = ({ title, imageSrc, href }: CategoryCardProps) => {
  const svgMarkup = getSvgMarkup(imageSrc);
  const isImageUrl = !svgMarkup && !!imageSrc;

  return (
    <Link
      href={href ?? ""}
      className="p-2 h-[150px] shadow-lg border border-gray-100 bg-[#f4f5f7] rounded-xl hover:bg-[#b5ddf0] transition-colors duration-200 flex flex-col items-center justify-center gap-3"
    >
      <div className="relative size-12 flex items-center justify-center">
        {svgMarkup ? (
          <div
            className="flex items-center justify-center size-full [&>svg]:w-full [&>svg]:h-full"
            dangerouslySetInnerHTML={{
              __html: svgMarkup,
            }}
          />
        ) : isImageUrl ? (
          <img
            src={imageSrc}
            alt={title}
            className="size-full object-contain"
            loading="lazy"
          />
        ) : null}
      </div>
      <p>{title}</p>
    </Link>
  );
};
