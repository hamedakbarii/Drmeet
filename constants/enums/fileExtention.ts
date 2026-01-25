enum FileExtention {
  JPG = ".jpg",
  JPEG = ".jpeg",
  PNG = ".png",
  GIF = ".gif",
  BMP = ".bmp",
  WEBP = ".webp",
  PDF = ".pdf",
}

const FileExtensionIconPath = {
  ".jpg": "/images/fileExtentions/jpg.svg",
  ".jpeg": "/images/fileExtentions/jpeg.svg",
  ".png": "/images/fileExtentions/png.svg",
  ".gif": "/images/fileExtentions/gif.svg",
  ".bmp": "/images/fileExtentions/bmp.svg",
  ".webp": "/images/fileExtentions/webp.svg",
  ".pdf": "/images/fileExtentions/pdf.svg",
} as const;

export { FileExtention, FileExtensionIconPath };
