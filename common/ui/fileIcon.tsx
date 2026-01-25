import Image from "next/image";

import { cn } from "@/lib/cn";

import { FileExtensionIconPath, FileExtention } from "@/constants/enums";

interface FileIconProps {
  fileExtention: FileExtention;
  className?: string;
}

export const FileIcon = ({ fileExtention, className }: FileIconProps) => {
  return (
    <div className={cn("relative size-12", className)}>
      <Image
        fill
        src={FileExtensionIconPath[fileExtention] || ""}
        alt="JPG_SVG"
      />
    </div>
  );
};
