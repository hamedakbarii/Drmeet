import * as z from "zod";

import { validateNationalCode } from "@/lib/validateNationalCode";
import { phoneNumberValidator } from "@/lib/phoneNumberValidator";

import { Gender } from "./types";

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

const ForgotPasswordSchema = z.object({
  smsVerificationCode: z.string(),
  step: z.number(),
});

const ForgotPasswordAuthenticationSchema = z
  .object({
    nationalCode: z
      .string()
      .min(1, "کد ملی خود را وارد کنید")
      .max(10, "کد ملی باید ده رقمی باشد")
      .refine((value) => validateNationalCode(value), "کد ملی متعبر نمی‌باشد"),
    captchaCode: z.string(),
    captcha: z.string().min(1, "عدد در تصویر را وارد کنید"),
  })
  .superRefine(({ captcha, captchaCode }, ctx) => {
    if (captcha === captchaCode) return;

    return ctx.addIssue({
      code: "custom",
      path: ["captcha"],
      message: "عدد وارد شده با تصویر مطابقت ندارد",
    });
  });

const ForgotPasswordSmsVerificationSchema = z
  .object({
    smsVerificationCode: z.string(),
    confirmCode: z
      .string({
        message: "کد تائید الزامیست",
      })
      .min(1, "کد تائید را وارد کنید")
      .max(4, "کد تائید باید 4 رقمی باشد"),
  })
  .superRefine(({ confirmCode, smsVerificationCode }, ctx) => {
    if (confirmCode === smsVerificationCode) return;

    return ctx.addIssue({
      code: "custom",
      path: ["confirmCode"],
      message: "کد تائید نادرست است",
    });
  });

const ForgotPasswordResetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(6, "رمز عبور باید حداقل 6 رقمی باشد")
      .max(400, "رمز عبور باید کمتر از 400 حروف باشد"),
    confirmPassword: z
      .string()
      .min(6, "رمز عبور باید حداقل 6 رقمی باشد")
      .max(400, "رمز عبور باید کمتر از 400 حروف باشد"),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password === confirmPassword) return;

    return ctx.addIssue({
      code: "custom",
      path: ["confirmPassword"],
      message: "رمز عبور و تائید رمز عبور باهم برابر نیست",
    });
  });

const RegisterSchema = z
  .object({
    baseInfo: z.object({
      firstName: z
        .string()
        .min(1, "نام الزامیست")
        .max(200, "نام باید کمتر از 200 کلمه باشد"),
      lastName: z
        .string()
        .min(1, "نام الزامیست")
        .max(200, "نام باید کمتر از 200 کلمه باشد"),
      nationalCode: z
        .string()
        .min(1, "کد ملی خود را وارد کنید")
        .max(10, "کد ملی باید ده رقمی باشد")
        .refine(
          (value) => validateNationalCode(value),
          "کد ملی متعبر نمی‌باشد"
        ),
      mobile: z
        .string({ message: "تلفن همراه الزامیست" })
        .min(11, "تلفن همراه باید 11 رقمی باشد")
        .max(11, "تلفن همراه باید 11 رقمی باشد"),
    }),
    smsVerification: z
      .object({
        smsVerificationCode: z.string(),
        confirmCode: z.string().min(1, "کد تائید را وارد کنید"),
      })
      .superRefine(({ confirmCode, smsVerificationCode }, ctx) => {
        if (confirmCode === smsVerificationCode) return;

        return ctx.addIssue({
          code: "custom",
          path: ["confirmCode"],
          message: "کد تائید نادرست است",
        });
      }),
    userInfo: z.object({
      userName: z
        .string()
        .min(1, "نام کاربری الزامیست")
        .max(200, "نام کاربری باید کمتر از 200 کلمه باشد"),
      password: z
        .string()
        .min(6, "رمز عبور باید حداقل 6 رقمی باشد")
        .max(400, "رمز عبور باید کمتر از 400 حروف باشد"),
      confirmPassword: z
        .string()
        .min(6, "رمز عبور باید حداقل 6 رقمی باشد")
        .max(400, "رمز عبور باید کمتر از 400 حروف باشد"),
      gender: z.enum([Gender.Male.toString(), Gender.Female.toString()], {
        message: "جنیست را انتخاب کنید",
      }),
      insurance: z.string({ message: "بیمه الزامیست" }).min(1, "بیمه الزامیست"),
    }),
    step: z.number(),
  })
  .superRefine(
    (
      {
        smsVerification: { confirmCode, smsVerificationCode },
        userInfo: { password, confirmPassword },
      },
      ctx
    ) => {
      if (confirmCode !== smsVerificationCode)
        return ctx.addIssue({
          code: "custom",
          path: ["smsVerification", "confirmCode"],
          message: "کد تائید درست نیست",
        });
      if (password !== confirmPassword)
        return ctx.addIssue({
          code: "custom",
          path: ["userInfo", "confirmPassword"],
          message: "رمز عبور و تائید رمز عبور باهم برابر نیست",
        });
    }
  );

const EditProfileSchema = z
  .object({
    profileImage: z.array(z.any()).nullable(),
    firstName: z
      .string()
      .min(1, "نام الزامیست")
      .max(200, "نام باید کمتر از 200 کلمه باشد"),
    lastName: z
      .string()
      .min(1, "نام الزامیست")
      .max(200, "نام باید کمتر از 200 کلمه باشد"),
    nationalCode: z
      .string()
      .min(1, "کد ملی خود را وارد کنید")
      .max(10, "کد ملی باید ده رقمی باشد")
      .refine((value) => validateNationalCode(value), "کد ملی متعبر نمی‌باشد"),
    mobile: z
      .string({ message: "تلفن همراه الزامیست" })
      .min(11, "تلفن همراه باید 11 رقمی باشد")
      .max(11, "تلفن همراه باید 11 رقمی باشد")
      .refine(
        (v) => phoneNumberValidator(v),
        "شماره تلفن همراه وارد شده معتبر نیست"
      ),
    userName: z
      .string()
      .min(1, "نام کاربری الزامیست")
      .max(200, "نام کاربری باید کمتر از 200 کلمه باشد"),
    password: z
      .string()
      .min(6, "رمز عبور باید حداقل 6 رقمی باشد")
      .max(400, "رمز عبور باید کمتر از 400 حروف باشد"),
    confirmPassword: z
      .string()
      .min(6, "رمز عبور باید حداقل 6 رقمی باشد")
      .max(400, "رمز عبور باید کمتر از 400 حروف باشد"),
    gender: z.enum([Gender.Male.toString(), Gender.Female.toString()], {
      message: "جنیست را انتخاب کنید",
    }),
    insurance: z.string({ message: "بیمه الزامیست" }).min(1, "بیمه الزامیست"),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword)
      return ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "رمز عبور و تائید رمز عبور باهم برابر نیست",
      });
  });

  // TODO: fixe the Validation Schema
const ReserveAppointmentSchema = z.object({
  fullName: z.string().nonempty("نام و نام خانوادگی خود را وارد کنید"),
  reserveDate: z
    .object({
      year: z.number(),
      month: z.number(),
      day: z.number(),
    })
    .required()
    .nullable(),
  expertise: z
    .object({
      label: z.string(),
      value: z.string(),
    })
    .nullable(),
  doctor: z
    .object({
      label: z.string().nonempty("پزشک مورد نظر را انتخاب کنید"),
      value: z.string().nonempty("پزشک مورد نظر را انتخاب کنید"),
    })
    .required()
    .nullable(),
  message: z.string().nullable(),
});

export {
  RespondCommentSchema,
  LoginSchema,
  ForgotPasswordSchema,
  ForgotPasswordAuthenticationSchema,
  ForgotPasswordSmsVerificationSchema,
  ForgotPasswordResetPasswordSchema,
  RegisterSchema,
  EditProfileSchema,
  ReserveAppointmentSchema,
};
