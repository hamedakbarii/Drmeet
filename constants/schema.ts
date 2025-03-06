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
      .min(1, "کد ملی خود را وارد کنید")
      .max(10, "کد ملی باید ده رقمی باشد")
      .refine((value) => validateNationalCode(value), "کد ملی متعبر نمی‌باشد"),

    password: z.string().min(1, "رمز عبور باید حداقل 6 رقمی باشد"),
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

const ForgotPasswordSchema = z
  .object({
    authentication: z.object({
      nationalCode: z
        .string()
        .min(1, "کد ملی خود را وارد کنید")
        .max(10, "کد ملی باید ده رقمی باشد")
        .refine(
          (value) => validateNationalCode(value),
          "کد ملی متعبر نمی‌باشد"
        ),
      captchaCode: z.string(),
      captcha: z.string().min(1, "عدد در تصویر را وارد کنید"),
    }),
    smsVerification: z.object({
      confirmCode: z
        .string({
          message: "کد تائید الزامیست",
        })
        .min(1, "کد تائید را وارد کنید")
        .max(4, "کد تائید باید 4 رقمی باشد"),
    }),
    resetPassword: z.object({
      password: z.string().min(6, "رمز عبور باید حداقل 6 رقمی باشد"),
      confirmPassword: z.string().min(6, "رمز عبور باید حداقل 6 رقمی باشد"),
    }),
    step: z.number(),
  })
  .superRefine(
    (
      {
        authentication: { captcha, captchaCode },
        resetPassword: { password, confirmPassword },
      },
      ctx
    ) => {
      if (captcha !== captchaCode)
        return ctx.addIssue({
          code: "custom",
          path: ["authentication", "captcha"],
          message: "مقدار وارد شده با عدد تصویر برابر نیست",
        });
      if (password !== confirmPassword)
        return ctx.addIssue({
          code: "custom",
          path: ["resetPassword", "confirmPassword"],
          message: "رمز عبور و تائید رمز عبور باهم برابر نیست",
        });
    }
  );

export { RespondCommentSchema, LoginSchema, ForgotPasswordSchema };
