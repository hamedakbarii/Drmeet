import * as z from "zod";

import { validateNationalCode } from "@/lib/validateNationalCode";

const RespondCommentSchema = z.object({
  message: z
    .string()
    .min(1, { message: "پاسخ خود را وارد کنید" })
    .max(100, "پاسخ شما نباید بیشتر از 100 حرف باشد"),
});

const LoginSchema = z
  .object({
    nationalCode: z
      .string()
      .min(1, "کد ملی خود را ورد کنید")
      .max(10, "کد ملی باید ده رقمی باشد")
      .refine((value) => validateNationalCode(value), "کد ملی متعبر نمی‌باشد"),

    password: z.string().min(1, "رمز عبور را وارد کنید"),
    captchaCode: z.string(),
    captcha: z.string().min(1, "عدد در تصویر را وارد کنید"),
  })
  .superRefine(({ captcha, captchaCode }, ctx) => {
    if (captcha === captchaCode) return;

    return ctx.addIssue({
      code: "custom",
      path: ["captcha"],
      message: "مقدار وارد شده با عدد تصویر برابر نیست",
    });
  });
export { RespondCommentSchema, LoginSchema };
