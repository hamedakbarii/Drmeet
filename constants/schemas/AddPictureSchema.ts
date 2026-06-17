import { z } from "zod";
import { PictureTypes } from "@/constants/enums";

const FileUploadValueSchema = z.union([
  z.string(),
  z.object({
    base64: z.string().optional(),
    data: z.string().optional(),
    url: z.string().optional(),
    file: z.any().optional(),
  }),
]);

export const AddPictureSchema = z.object({
  title: z.string().min(1, "عنوان الزامی است"),
  picture: FileUploadValueSchema.refine(
    (val) => {
      if (typeof val === "string") return val.length > 0;
      if (typeof val === "object" && val !== null) {
        return !!(val.base64 || val.data || val.url || val.file);
      }
      return false;
    },
    { message: "تصویر الزامی است" },
  ),
  pictureType: z.nullable(
    z.nativeEnum(PictureTypes, {
      required_error: "نوع تصویر الزامی است",
    }),
  ),
});

export type AddPictureFormValues = z.infer<typeof AddPictureSchema>;
