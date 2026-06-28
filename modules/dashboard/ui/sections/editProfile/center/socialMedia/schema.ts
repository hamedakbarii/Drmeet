import { z } from "zod";

const AddSocialSchema = z.object({
  name: z.string().min(1, "عنوان شبکه اجتماعی الزامی است"),
  address: z
    .string()
    .min(1, "آدرس شبکه اجتماعی الزامی است")
    .url("لطفاً یک آدرس معتبر وارد کنید"),
  picture: z
    .instanceof(File, { message: "فایل تصویر نامعتبر است" })
    .optional()
    .refine(
      (file) => {
        if (!file) return true;
        const validTypes = [
          "image/jpeg",
          "image/png",
          "image/jpg",
          "image/svg+xml",
          "image/webp",
        ];
        return validTypes.includes(file.type);
      },
      { message: "فرمت فایل باید JPEG, PNG, SVG یا WEBP باشد" },
    )
    .refine(
      (file) => {
        if (!file) return true;
        return file.size <= 2 * 1024 * 1024;
      },
      { message: "حجم فایل نباید بیشتر از 2 مگابایت باشد" },
    ),
  pictureExtension: z.string().optional(),
});

export { AddSocialSchema };
