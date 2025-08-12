import Image from "next/image";

import { cn } from "@/lib/cn";
import { FileExtention } from "@/constants/enums/fileExtention";

interface FileIconProps {
  fileName?: string;
  fileExtention: FileExtention;
  className?: string;
}

export const FileIcon = ({
  fileName,
  fileExtention,
  className,
}: FileIconProps) => {
  const fileIconPath = {
    ".jpg": "/images/fileExtentions/jpg.svg",
    ".jpeg": "/images/fileExtentions/jpeg.svg",
    ".png": "/images/fileExtentions/png.svg",
    ".gif": "/images/fileExtentions/gif.svg",
    ".bmp": "/images/fileExtentions/bmp.svg",
    ".webp": "/images/fileExtentions/webp.svg",
    ".pdf": "/images/fileExtentions/pdf.svg",
  } as const;

  // if (fileExtention.includes(".jpg"))
  return (
    <div className={cn("relative size-12", className)}>
      <Image fill src={fileIconPath[fileExtention] || ""} alt="JPG_SVG" />
    </div>
  );
};
