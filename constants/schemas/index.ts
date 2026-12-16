import moment, { Moment } from "moment";
import * as z from "zod";

import { phoneNumberValidator } from "@/lib/phoneNumberValidator";
import { toPersianDigits } from "@/lib/dateTimeHelper";

import { DayValue } from "@hassanmojab/react-modern-calendar-datepicker";
import {
  ShiftActivityStatus,
  Status,
  DoctorServiceType,
  FileUploadType,
  FileUploadTypeLength,
  PictureTypes,
  User,
  PatientTypes,
  ConsultationType,
  CenterOwnershipTypes,
  LayoutPageType,
  AppointmentType,
} from "../enums";
import { OnlineConsultationStatus } from "../enums/onlineConsultationStatus";

export const BLOG_MAXIMUM_LENGTH = 2000;
export const MAX_DESCRIPTION_LENGTH = 200;
const MAX_FILE_SIZE = 100_000_000;

const TimeMomentStrict = z
  .custom<Moment>()
  .refine((m) => moment.isMoment(m) && m.isValid(), {
    message: "زمان را انتخاب کنید",
  });

const CreateCommentSchema = z.object({
  subject: z
    .string({
      message: "موضوع نظر خود را وارد کنید",
    })
    .min(1, {
      message: "موضوع نظر خود را وارد کنید",
    })
    .max(50, `موضوع شما نباید بیشتر از ${toPersianDigits(50)} حرف باشد`),
  text: z
    .string({
      message: "موضوع نظر خود را وارد کنید",
    })
    .min(1, {
      message: "موضوع نظر خود را وارد کنید",
    })
    .max(100, `موضوع شما نباید بیشتر از ${toPersianDigits(100)} حرف باشد`),
  score: z
    .number({
      message: "امتیاز خود را وارد ثبت کنید",
    })
    .max(5, `امتیاز نمی‌‌تواند بیشتر از ${toPersianDigits(5)} باشد`),
  behaviorScore: z
    .number({
      message: "امتیاز خود را وارد ثبت کنید",
    })
    .max(5, `امتیاز نمی‌‌تواند بیشتر از ${toPersianDigits(5)} باشد`),
  economicEfficiencyScore: z
    .number({
      message: "امتیاز خود را وارد ثبت کنید",
    })
    .max(5, `امتیاز نمی‌‌تواند بیشتر از ${toPersianDigits(5)} باشد`),
  recoveryScore: z
    .number({
      message: "امتیاز خود را وارد ثبت کنید",
    })
    .max(5, `امتیاز نمی‌‌تواند بیشتر از ${toPersianDigits(5)} باشد`),
  treatmentQualityScore: z
    .number({
      message: "امتیاز خود را وارد ثبت کنید",
    })
    .max(5, `امتیاز نمی‌‌تواند بیشتر از ${toPersianDigits(5)} باشد`),
});

const LoginSchema = (showCaptcha: boolean) =>
  z
    .object({
      username: z.string().min(1, "نام کاربری خود را وارد کنید"),
      password: z.string().min(1, "رمز عبور را وارد کنید"),
      patientType: z.nativeEnum(PatientTypes),
      captchaCode: z.string(),
      captcha: showCaptcha
        ? z.string().min(1, "عدد در تصویر را وارد کنید")
        : z.string().optional(),
    })
    .superRefine(({ captcha, captchaCode }, ctx) => {
      if (!captcha) return;

      if (captcha !== captchaCode) {
        ctx.addIssue({
          code: "custom",
          path: ["captcha"],
          message: "مقدار وارد شده با عدد تصویر برابر نیست",
        });
      }
    });

const ForgotPasswordSchema = z.object({
  userName: z.string().min(1, "نام کاربری خود را وارد کنید"),
  step: z.number(),
});

const ForgotPasswordAuthenticationSchema = z
  .object({
    userName: z.string().min(1, "نام کاربری خود را وارد کنید"),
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

const ForgotPasswordSmsVerificationSchema = z.object({
  confirmCode: z
    .string({
      message: "کد تائید الزامیست",
    })
    .min(1, "کد تائید را وارد کنید")
    .max(4, "کد تائید باید 4 رقمی باشد"),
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
        .string({
          message: "کد ملی خود را وارد کنید",
        })
        .min(10, "کد ملی خود را وارد کنید")
        .max(12, `کد ملی باید ${(10).toLocaleString("fa-IR")} رقمی باشد`),
      mobile: z
        .string({ message: "تلفن همراه الزامیست" })
        .min(11, "تلفن همراه باید 11 رقمی باشد")
        .max(11, "تلفن همراه باید 11 رقمی باشد"),
    }),
    userInfo: z.object({
      password: z
        .string()
        .min(3, `رمز عبور باید حداقل ${toPersianDigits(3)} رقمی باشد`)
        .max(400, `رمز عبور باید کمتر از ${toPersianDigits(400)} حروف باشد`),
      confirmPassword: z
        .string()
        .min(3, `رمز عبور باید حداقل ${toPersianDigits(3)} رقمی باشد`)
        .max(400, `رمز عبور باید کمتر از ${toPersianDigits(400)} حروف باشد`),
    }),
    step: z.number(),
  })
  .superRefine(({ userInfo: { password, confirmPassword } }, ctx) => {
    if (password !== confirmPassword)
      return ctx.addIssue({
        code: "custom",
        path: ["userInfo", "confirmPassword"],
        message: "رمز عبور و تائید رمز عبور باهم برابر نیست",
      });
  });

const CenterRegisterSchema = z
  .object({
    baseInfo: z.object({
      name: z
        .string()
        .min(1, "نام الزامیست")
        .max(
          100,
          `نام باید کمتر از ${(100).toLocaleString("fa-IR")} کلمه باشد`,
        ),
      centerType: z
        .string({
          message: "نوع مرکز را انتخاب کنید",
        })
        .min(1, "نوع مرکز را انتخاب کنید"),
      city: z
        .string({ message: "شهر را انتخاب کنید" })
        .min(1, "شهر را انتخاب کنید"),
      province: z
        .string({ message: "استان را انتخاب کنید" })
        .min(1, "استان را انتخاب کنید"),
      region: z
        .string({ message: "منطقه را وارد کنید" })
        .min(1, "منطقه را وارد کنید"),
    }),
    userInfo: z.object({
      adminName: z
        .string({ message: "نام ادمین را وارد کنید" })
        .min(1, "نام ادمین را وارد کنید"),
      password: z
        .string()
        .min(3, `رمز عبور باید حداقل ${(3).toLocaleString("fa-IR")} رقمی باشد`)
        .max(
          400,
          `رمز عبور باید کمتر از ${(400).toLocaleString("fa-IR")} حروف باشد`,
        ),
      confirmPassword: z
        .string()
        .min(3, `رمز عبور باید حداقل ${(3).toLocaleString("fa-IR")} رقمی باشد`)
        .max(
          400,
          `رمز عبور باید کمتر از ${(400).toLocaleString("fa-IR")} حروف باشد`,
        ),
    }),
    step: z.number(),
  })
  .superRefine(({ userInfo: { password, confirmPassword } }, ctx) => {
    if (password !== confirmPassword)
      return ctx.addIssue({
        code: "custom",
        path: ["userInfo", "confirmPassword"],
        message: "رمز عبور و تائید رمز عبور باهم برابر نیست",
      });
  });
const EditPatientProfileSchema = z.object({
  picture: z
    .instanceof(File, {
      message: "تصویر الزامیست",
    })
    .and(
      z.object({
        preview: z.string(),
        base64: z.string(),
        path: z.string(),
      }),
    )
    .or(
      z.string({
        message: "تصویر الزامیست",
      }),
    )
    .nullable(),
  firstName: z
    .string()
    .min(1, "نام الزامیست")
    .max(200, "نام باید کمتر از 200 کلمه باشد"),
  lastName: z
    .string()
    .min(1, "نام الزامیست")
    .max(200, "نام باید کمتر از 200 کلمه باشد"),
  nationalCode: z
    .string({
      message: "کد ملی خود را وارد کنید",
    })
    .min(1, "کد ملی خود را وارد کنید")
    .max(10, `کد ملی باید ${(10).toLocaleString("fa-IR")} رقمی باشد`),
  mobile: z
    .string({ message: "تلفن همراه الزامیست" })
    .min(11, "تلفن همراه باید 11 رقمی باشد")
    .max(11, "تلفن همراه باید 11 رقمی باشد")
    .nullish(),
  userName: z
    .string()
    .min(1, "نام کاربری الزامیست")
    .max(200, "نام کاربری باید کمتر از 200 کلمه باشد"),
  insurance: z
    .number({ message: "بیمه الزامیست" })
    .min(1, "بیمه الزامیست")
    .nullish(),
  email: z
    .string({ message: "ایمیل الزامیست" })
    .email({
      message: "ایمیل الزامیست",
    })
    .nullish(),
  supplementInsurance: z
    .number({ message: "بیمه تکمیلی الزامیست" })
    .min(1, "بیمه الزامیست")
    .nullish(),
  birthDay: z.custom<DayValue>().nullish(),
});

const EditDoctorProfileSchema = z.object({
  firstName: z
    .string({
      message: "نام الزامیست",
    })
    .min(1, "نام الزامیست")
    .max(50, `نام باید کمتر از ${(50).toLocaleString("fa-IR")} کارکتر باشد`),
  lastName: z
    .string({
      message: "نام خانوادگی الزامیست",
    })
    .min(1, "نام خانوادگی الزامیست")
    .max(
      50,
      `نام خانوادگی باید کمتر از ${(50).toLocaleString("fa-IR")} کارکتر باشد`,
    ),
  fatherName: z
    .string()
    .max(
      50,
      `نام خانوادگی باید کمتر از ${(50).toLocaleString("fa-IR")} کارکتر باشد`,
    )
    .nullable(),
  bio: z
    .string()
    .max(1000, `بیو باید کمتر از ${toPersianDigits(1000)} کارکتر باشد`)
    .nullable(),
  expertise: z
    .string({
      message: "تخصص را انتخاب کنید",
    })
    .min(1, "تخصص را انتخاب کنید"),
  description: z
    .string()
    .max(1000, `بیو باید کمتر از ${toPersianDigits(1000)} کارکتر باشد`)
    .nullable(),
  provinceId: z
    .string()
    .max(100, `بیو باید کمتر از ${toPersianDigits(100)} کارکتر باشد`)
    .nullable(),
  cityId: z
    .string()
    .max(100, `بیو باید کمتر از ${toPersianDigits(100)} کارکتر باشد`)
    .nullable(),
  region: z
    .string()
    .max(100, `بیو باید کمتر از ${toPersianDigits(100)} کارکتر باشد`)
    .nullable(),
  over15YearsOfExperience: z.boolean().nullable(),
  password: z
    .string()
    .max(6, `رمز عبور باید حداکثر ${(6).toLocaleString("fa-IR")} باشد`)
    .nullable(),
  birthDate: z.string().date("تاریخ تولد نامعتبر است").nullable(),
  webSite: z.string().url("آدرس وبسایت نامعتبر است").nullable(),
  numberOfMedicalSystem: z
    .string()
    .max(10, `حداکثر طول شماره نظام پزشکی ${(10).toLocaleString("fa-IR")}`)
    .nullable(),
  email: z.string().email("آدرس ایمیل نامعتبر است").nullable(),
  centerId: z.array(z.string()).nullable(),
  picture: z
    .instanceof(File)
    .and(
      z.object({
        preview: z.string(),
        base64: z.string(),
      }),
    )
    .or(z.string())
    .nullable(),
  inPerson: z.boolean().default(false),
  isVideoConsultation: z.boolean().default(false),
  isPhoneConsultation: z.boolean().default(false),
});

const ReserveAppointmentSchema = z.object({
  center: z
    .object(
      {
        label: z.string().nonempty("مرکز مورد نظر را انتخاب کنید"),
        value: z
          .number({
            message: "مرکز مورد نظر را انتخاب کنید",
          })
          .min(1, "مرکز مورد نظر را انتخاب کنید"),
      },
      {
        message: "مرکز مورد نظر را انتخاب کنید",
      },
    )
    .required(),
  department: z
    .object(
      {
        label: z.string().nonempty("بخش مورد نظر را انتخاب کنید"),
        value: z
          .number({
            message: "بخش مورد نظر را انتخاب کنید",
          })
          .min(1, "بخش مورد نظر را انتخاب کنید"),
      },
      {
        message: "مرکز مورد نظر را انتخاب کنید",
      },
    )
    .required(),
  date: z
    .object(
      {
        label: z
          .string({
            message: "تاریخ مورد نظر را انتخاب کنید",
          })
          .nonempty("تاریخ مورد نظر را انتخاب کنید"),
        value: z
          .string({
            message: "تاریخ مورد نظر را انتخاب کنید",
          })
          .min(1, "تاریخ مورد نظر را انتخاب کنید"),
      },
      {
        message: "مرکز مورد نظر را انتخاب کنید",
      },
    )
    .required(),
  times: z.array(
    z
      .object({
        label: z.string().nonempty("زمان مورد نظر را انتخاب کنید"),
        value: z.string().nonempty("زمان مورد نظر را انتخاب کنید"),
      })
      .required(),
    {
      message: "زمان مورد نظر را انتخاب کنید",
    },
  ),
});

// TODO: Remove this and fix the component in landing
const ReserveTimeSchema = z.object({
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

const AddShiftSchema = z.object({
  description: z
    .string()
    .max(100, `توضیحات نباید بیشتر از ${toPersianDigits(100)} کارکتر شود`)
    .nullable(),
  startTime: TimeMomentStrict,
  endTime: TimeMomentStrict,
  meetTime: z
    .number({
      message: "زمان ویزیت را وارد کنید",
    })
    .min(5, `حداقل زمان ویزیت ${(5).toLocaleString("fa-IR")} دقیقه است`)
    .max(60, `حداکثر زمان ویزیت ${(60).toLocaleString("fa-IR")} دقیقه است`),
  activityStatus: z.nativeEnum(ShiftActivityStatus, {
    message: "وضعیت شیفت را تعیین کنید",
  }),
});

const AddBlogSchema = z.object({
  blogCategoryId: z.number({ message: "دسته‌بندی الزامیست" }).min(1, "دسته‌بندی الزامیست"),
  title: z
    .string({
      message: "عنوان الزامیسیت",
    })
    .min(1, "عنوان الزامیست"),
  summaryText: z
    .string({
      message: "عنوان الزامیسیت",
    })
    .min(1, "عنوان الزامیست"),
  text: z
    .string({
      message: "متن الزامیست",
    })
    .min(1, "متن الزامیست"),
  tags: z
    .array(z.string(), {
      message: "برچسب الزامیست",
    })
    .min(1, "برچسب الزامیست"),
  picture: z
    .instanceof(File, { message: "تصویر الزامیست" })
    .and(
      z.object({
        preview: z.string(),
        base64: z.string(),
        path: z.string(),
      }),
    ),
});

const EditBlogSchema = z.object({
  title: z
    .string({
      message: "عنوان الزامیسیت",
    })
    .min(1, "عنوان الزامیست"),
  summaryText: z
    .string({
      message: "عنوان الزامیسیت",
    })
    .min(1, "عنوان الزامیست"),
  text: z
    .string({
      message: "متن الزامیست",
    })
    .min(1, "متن الزامیست"),
  tags: z
    .array(z.string(), {
      message: "برچسب الزامیست",
    })
    .min(1, "برچسب الزامیست"),
  picture: z
    .instanceof(File)
    .and(
      z.object({
        preview: z.string(),
        base64: z.string(),
        path: z.string(),
      }),
    )
    .or(z.string()),
});

const AddSliderSchema = z.object({
  title: z
    .string({
      message: "عنوان الزامیسیت",
    })
    .min(1, "عنوان الزامیست")
    .max(100, `عنوان نباید بیشتر از ${toPersianDigits(100)} کارکتر شود`),
  picture: z
    .instanceof(File, {
      message: "تصویر الزامیست",
    })
    .and(
      z.object(
        {
          preview: z.string(),
          base64: z.string(),
          path: z.string(),
        },
        {
          message: "تصویر الزامیست",
        },
      ),
    ),
  expireDate: z.custom<DayValue>().optional(),
});

const EditSliderSchema = z.object({
  title: z
    .string({
      message: "عنوان الزامیسیت",
    })
    .min(1, "عنوان الزامیست")
    .max(100, `عنوان نباید بیشتر از ${toPersianDigits(100)} کارکتر شود`),
  picture: z
    .instanceof(File, {
      message: "تصویر الزامیست",
    })
    .and(
      z.object({
        preview: z.string(),
        base64: z.string(),
        path: z.string(),
      }),
    )
    .or(
      z.string({
        message: "تصویر الزامیست",
      }),
    ),
  expireDate: z.custom<DayValue>().optional(),
});

const ParsizTebReceiveTurnSchema = z.object({
  // The nearest-shift flow has no shift-range id (the endpoint only returns a
  // shift id), and the API accepts this parameter as optional.
  centerDoctorShiftRangeId: z.number().min(1).nullish(),
  centerId: z.number().min(1),
  requestTimes: z.array(z.string()).min(1),
  requestDate: z.string().min(1),
  tariff: z.object({
    id: z.number().min(1),
    name: z.string().min(1),
    doctorServiceType: z.nativeEnum(DoctorServiceType),
    price: z.number().min(1),
    payAble: z.number().min(0),
  }),
  bankId: z
    .number({
      message: "درگاه پرداخت را انتخاب کنید",
    })
    .min(1, {
      message: "درگاه پرداخت را انتخاب کنید",
    }),
  comment: z.string().max(200),
  departmentId: z.number().optional(),
});

const DrMeetReceiveTurnSchema = z.object({
  shiftId: z.number().min(1),
  timeId: z.number().min(1),
  date: z.string().min(1),
  startTime: z.string().min(1),
  centerId: z.number().min(1),
  tariff: z.object({
    id: z.number().min(1),
    name: z.string().min(1),
    price: z.number().min(1),
    // Some services are fully covered, so payAble can legitimately be 0.
    payAble: z.number().min(0),
  }),
  bankId: z
    .number({
      message: "درگاه پرداخت را انتخاب کنید",
    })
    .min(1, {
      message: "درگاه پرداخت را انتخاب کنید",
    }),
  description: z.string().max(200).nullable(),
});

const AddCenterServiceByAdminSchema = z.object({
  name: z
    .string({
      message: "نام الزامیست",
    })
    .min(1, "نام الزامیست"),
  status: z.nativeEnum(Status),
});

const CenterGeneralInfoSchema = z.object({
  faxNumber: z.string().optional(),
  adminDisplayName: z
    .string({
      message: "نام مدیر الزامیست",
    })
    .min(4, `نام مدیر باید حداقل ${(4).toLocaleString("fa-IR")} حرف باشد`),
  name: z
    .string({
      message: "نام الزامیست",
    })
    .min(4, `نام باید حداقل ${(4).toLocaleString("fa-IR")} حرف باشد`),
  email: z.string().optional(),
  webSite: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  phoneNumber: z.string().optional(),
  description: z.string().optional(),
  bio: z.string().optional(),
  dateOfEstablishment: z.custom<DayValue>().optional(),
  picture: z
    .instanceof(File, {
      message: "تصویر الزامیست",
    })
    .and(
      z.object({
        preview: z.string(),
        base64: z.string(),
        path: z.string(),
      }),
    )
    .or(
      z.string({
        message: "تصویر الزامیست",
      }),
    ),
});

const CenterPictureSchema = z.object({
  picture: z
    .instanceof(File, {
      message: "تصویر الزامیست",
    })
    .and(
      z.object({
        preview: z.string(),
        base64: z.string(),
      }),
    )
    .or(
      z.string({
        message: "تصویر الزامیست",
      }),
    ),
  pictureType: z.nativeEnum(PictureTypes, {
    message: "نوع تصویر را انتخاب کنید",
  }),
});

const AddInsuranceSchema = z.object({
  name: z
    .string({
      message: "نام الزامیست",
    })
    .min(1, "نام الزامیست"),
  picture: z
    .instanceof(File, {
      message: "تصویر الزامیست",
    })
    .and(
      z.object(
        {
          preview: z.string(),
          base64: z.string(),
          path: z.string(),
        },
        {
          message: "تصویر الزامیست",
        },
      ),
    )
    .or(
      z
        .string({
          message: "تصویر الزامیست",
        })
        .refine((v) => v, "تصویر الزامیست"),
    ),
  isBaseInsurance: z.nativeEnum(Status),
  status: z.nativeEnum(Status),
});

const AddExpertiseSchema = z.object({
  name: z
    .string({
      message: "نام الزامیست",
    })
    .min(1, "نام الزامیست"),
});

const AddCenterTypeSchema = z.object({
  name: z
    .string({
      message: "نام الزامیست",
    })
    .min(1, "نام الزامیست"),
  centerType: z.nativeEnum(CenterOwnershipTypes, {
    message: "نام الزامیست",
  }),
  status: z.nativeEnum(Status),
});

const AddProvinceSchema = z.object({
  name: z
    .string({
      message: "نام الزامیست",
    })
    .min(1, "نام الزامیست"),
});

const AddCitySchema = z.object({
  name: z
    .string({
      message: "نام الزامیست",
    })
    .min(1, "نام الزامیست"),
  province: z
    .number({
      message: "نام الزامیست",
    })
    .min(1, "نام الزامیست"),
});

const EditCitySchema = z.object({
  name: z
    .string({
      message: "نام الزامیست",
    })
    .min(1, "نام الزامیست"),
});

const AddDoctorToCenterSchema = z.object({
  doctorId: z
    .number({
      message: "پزشک مورد نظر راانتخاب کنید",
    })
    .min(1, "پزشک مورد نظر راانتخاب کنید"),
  departmentId: z
    .number({
      message: "بخش مورد نظر راانتخاب کنید",
    })
    .min(1, "بخش مورد نظر راانتخاب کنید"),
});

const EditDoctorToCenterSchema = z.object({
  departmentId: z
    .number({
      message: "بخش مورد نظر راانتخاب کنید",
    })
    .min(1, "بخش مورد نظر راانتخاب کنید"),
});

const WorkPlaceSchema = z.object({
  userType: z.nativeEnum(User, {
    message: "نوع کاربر را انتخاب کنید",
  }),
  center: z
    .number({
      message: "مرکز مورد نظر را انتخاب کنید",
    })
    .min(1, "مرکز مورد نظر را انتخاب کنید"),
  centerType: z
    .nativeEnum(CenterOwnershipTypes, {
      message: "نوع مرکز مورد نظر را انتخاب کنید",
    })
    .nullable(),
});

const AddFeedbackSchema = z.object({
  text: z
    .string({
      message: "متن مورد نظر را وارد کنید",
    })
    .min(1, "متن مورد نظر را وارد کنید"),
  type: z
    .string({
      message: "مرکز مورد نظر را انتخاب کنید",
    })
    .min(1, "مرکز مورد نظر را انتخاب کنید"),
  points: z
    .array(
      z.object({
        type: z.nativeEnum(Status, {
          message: "نوع کاربر را انتخاب کنید",
        }),
        message: z
          .string({
            message: "نوع کاربر را انتخاب کنید",
          })
          .min(0),
      }),
    )
    .min(0),
});

const AddDoctorTariffSchema = z.object({
  price: z
    .number({
      message: "مبلغ را وارد کنید",
    })
    .min(1, "مبلغ را وارد کنید")
    .default(0),
  percentagePayment: z
    .number({
      message: "درصد پرداخت را وارد کنید",
    })
    .min(0, "درصد پرداخت را وارد کنید")
    .max(100, "حداکثر درصد پرداخت صد می‌باشد")
    .default(0),
  doctorServiceType: z
    .nativeEnum(DoctorServiceType, {
      message: "نوع مشاوره را مشخص کنید",
    })
    .default(DoctorServiceType.Others),
});

const CreateBlogCommentSchema = z.object({
  subject: z
    .string({
      message: "عوضوع را وارد کنید",
    })
    .min(1, "عوضوع را وارد کنید")
    .default(""),
  text: z
    .string({
      message: "متن را وارد کنید",
    })
    .min(1, "متن را وارد کنید")
    .default(""),
  score: z
    .number({
      message: "امتیاز را وارد کنید",
    })
    .min(1, "امتیاز را وارد کنید")
    .default(0),
});

// const AddMedicalFileSchema = z.object({
//   galleyImageType: z.number().min(1, "نوع تصویر را انتخاب کنید"),
//   file: z
//     .instanceof(File, {
//       message: "تصویر الزامیست",
//     })
//     .and(
//       z.object(
//         {
//           preview: z.string(),
//           base64: z.string(),
//           path: z.string(),
//         },
//         {
//           message: "تصویر الزامیست",
//         },
//       ),
//     ),
// });
const FileItemSchema = z.object({
  preview: z.string(),
  base64: z.string(),
  path: z.string(),
  name: z.string(),
  size: z.number(),
  type: z.string(),
});

// Schema جدید با پشتیبانی از چند فایل
const AddMedicalFileSchema = z.object({
  galleyImageType: z.number().min(1, "نوع تصویر را انتخاب کنید"),
  files: z.array(FileItemSchema).min(1, "حداقل یک فایل را انتخاب کنید"),
});

const LocationSchema = z.object({
  city: z
    .number({
      message: "شهر الزامیست",
    })
    .min(1, "شهر الزامیست"),
  region: z
    .string({
      message: "منطقه الزامیست",
    })
    .min(1, "منطقه الزامیست"),
});

const AddLayoutItemSchema = z.object({
  title: z
    .string({
      message: "عنوان الزامیست",
    })
    .min(1, "عنوان الزامیست")
    .default(""),
  pageType: z.nativeEnum(LayoutPageType).default(LayoutPageType.Center),
  priority: z
    .number({
      message: "اولویت الزامیست",
    })
    .min(1, `حداقل اولویت ${(1).toLocaleString("fa-IR")}`)
    .max(100, `حداکثر اولویت ${(100).toLocaleString("fa-IR")}`)
    .default(0),
  indexFromUI: z
    .number({
      message: "اولویت نمایش الزامیست",
    })
    .min(1, `حداقل اولویت نمایش ${(1).toLocaleString("fa-IR")}`)
    .max(100, `حداکثر اولویت نمایش ${(100).toLocaleString("fa-IR")}`)
    .default(0),
});

const PasswordManagementSchema = z
  .object({
    password: z
      .string({
        message: "رمز عبور الزامیست",
      })
      .min(3, `رمز عبور باید حداقل ${(3).toLocaleString("fa-IR")} رقمی باشد`)
      .max(400, `رمز عبور باید کمتر از ${toPersianDigits(400)} حروف باشد`)
      .default("111"),
    confirmPassword: z
      .string({
        message: "تائید رمز عبور الزامیست",
      })
      .min(
        3,
        `تائید رمز عبور باید حداقل ${(3).toLocaleString("fa-IR")} رقمی باشد`,
      )
      .max(400, `تائید رمز عبور باید کمتر از ${toPersianDigits(400)} حروف باشد`)
      .default("111"),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password === confirmPassword) return;

    return ctx.addIssue({
      code: "custom",
      path: ["confirmPassword"],
      message: "رمز عبور و تائید رمز عبور باهم برابر نیست",
    });
  });

const CenterSettingsSchema = z.object({
  appointmentType: z.nativeEnum(AppointmentType, {
    message: "شیوه رزرو وقت را انتخاب کنید",
  }),
  defaultDoctor: z
    .object({
      label: z.string(),
      value: z.number(),
    })
    .nullish(),
});

const PaySchema = z.object({
  bankId: z
    .number({
      message: "درگاه پرداخت را انتخاب کنید",
    })
    .min(1, {
      message: "درگاه پرداخت را انتخاب کنید",
    }),
});

const AddCenterDepartmentSchema = z.object({
  title: z
    .string({
      message: "عنوان بخش را وارد کنید",
    })
    .min(1, {
      message: "عنوان بخش را وارد کنید",
    }),
});

const OtpAuthSchema = z.object({
  nationalCode: z
    .string({
      message: "کدملی را وارد کنید",
    })
    .min(1, {
      message: "کدملی را وارد کنید",
    })
    .max(12, `کدملی باید ${(11).toLocaleString("fa-IR")} باشد`),
});

const OtpAuthLoginSchema = z.object({
  username: z.string().min(1).max(11),
  code: z
    .string({
      message: "کد تائید الزامیست",
    })
    .min(1, "کد تائید را وارد کنید")
    .max(4, `کد تائید باید ${(4).toLocaleString("fa-IR")} رقمی باشد`),
});

const OtpAuthRegisterSchema = z.object({
  firstName: z
    .string({
      message: "نام الزامیست",
    })
    .min(1, {
      message: "نام الزامیست",
    }),
  lastName: z
    .string({
      message: "نام الزامیست",
    })
    .min(1, {
      message: "نام الزامیست",
    }),
  nationalCode: z
    .string({
      message: "کد ملی الزامیست",
    })
    .min(
      10,
      `کد ملی باید ${(10).toLocaleString("fa-IR")} یا ${(12).toLocaleString(
        "fa-IR",
      )} رقمی باشد`,
    )
    .max(12, `کد ملی تباید بیشتر از ${(12).toLocaleString("fa-IR")} رقم باشد`),
  phoneNumber: z
    .string({
      message: "تلفن همراه را وارد کنید",
    })
    .min(1, {
      message: "تلفن همراه را وارد کنید",
    })
    .max(11, `تلفن همراه باید ${(11).toLocaleString("fa-IR")} باشد`),
  code: z
    .string({
      message: "کد تائید الزامیست",
    })
    .min(1, "کد تائید را وارد کنید")
    .max(4, `کد تائید باید ${(4).toLocaleString("fa-IR")} رقمی باشد`),
});

const AdminSettingsSchema = z.object({
  siteSettings: z.object({
    appVersion: z
      .string({
        message: "ورژن نرم افزار را مشخص کنید",
      })
      .min(1, "ورژن نرم افزار را مشخص کنید"),
    apiVersion: z
      .string({
        message: "ورژن API را مشخص کنید",
      })
      .min(1, "ورژن API را مشخص کنید"),

    fileUploadSetting: z
      .array(
        z.object({
          type: z.nativeEnum(FileUploadType, {
            message: "نوع تنظیمات را انتخاب کنید",
          }),
          maximumSize: z
            .number()
            .min(
              1,
              `حداقل حجم فایل ${(1).toLocaleString("fa-IR")} کیلوبایت می‌باشد`,
            )
            .max(
              MAX_FILE_SIZE,
              `حداکثر حجم فایل ${MAX_FILE_SIZE} کیلوبایت می‌باشد`,
            ),
          validExtensions: z
            .array(z.string())
            .min(1, "حداقل یک فرمت باید انتخاب شود"),
        }),
      )
      .min(1, "حداقل یک مورد تنظیمات آپلود فایل باید ایجاد شود")
      .max(
        FileUploadTypeLength,
        `حداکثر تنظیمات آپلود فایل ${(8).toLocaleString("fa-IR")} مورد است`,
      ),
  }),
});

const AddQASchema = z.object({
  questions: z
    .array(
      z.object({
        question: z
          .string({
            message: "سوال را وارد کنید",
          })
          .min(1, "سوال را وارد کنید"),
        text: z
          .string({
            message: "متن مورد نظر را وارد کنید",
          })
          .min(1, "متن مورد نظر را وارد کنید"),
      }),
    )
    .min(1, "حداقل یک پرسش و پاسخ الزامیست"),
});

const AddLicenseSchema = z.object({
  name: z
    .string({
      message: "نام الزامیست",
    })
    .min(1, "نام الزامیست"),
  status: z.nativeEnum(Status),
});

const UpdateCenterLicenseSchema = z.object({
  startDate: z.object({
    year: z.number().min(1),
    month: z.number().min(1),
    day: z.number().min(1),
  }),
  expiredDate: z.object({
    year: z.number().min(1),
    month: z.number().min(1),
    day: z.number().min(1),
  }),
  licenseIds: z.array(z.number()).min(1, "انتخاب یک لایسنس الزامیست"),
});

const RequestConsultationSchema = z.object({
  description: z
    .string({
      message: "توضیحات الزامیست",
    })
    .min(1, "توضیحات الزامیست"),
});

const AddConsultationSchema = z.object({
  doctor: z
    .number({
      message: "پزشک را انتخاب کنید",
    })
    .min(1, "پزشک را انتخاب کنید"),
  service: z
    .number({
      message: "پزشک را انتخاب کنید",
    })
    .min(1, "پزشک را انتخاب کنید"),
  description: z.string({
    message: "توضیحات را وارد کنید",
  }),
});

const AdminGeneralInfoSchema = z.object({
  firstName: z
    .string()
    .min(1, "نام الزامی است")
    .max(100, "نام نباید بیش از ۱۰۰ کاراکتر باشد"),
  lastName: z
    .string()
    .min(1, "نام خانوادگی الزامی است")
    .max(100, "نام خانوادگی نباید بیش از ۱۰۰ کاراکتر باشد"),
  email: z
    .string()
    .email("ایمیل معتبر نیست")
    .or(z.literal(""))
    .optional()
    .nullable(),
  phoneNumber: z
    .string()
    .regex(/^09[0-9]{9}$/, "شماره موبایل معتبر نیست")
    .optional()
    .nullable(),
  bio: z
    .string()
    .max(500, "بیوگرافی نباید بیش از ۵۰۰ کاراکتر باشد")
    .optional()
    .nullable(),
  picture: z.union([z.string(), z.instanceof(File)]).optional(),
});

const AdminPasswordManagementSchema = z
  .object({
    password: z
      .string()
      .min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد")
      .max(50, "رمز عبور نباید بیش از ۵۰ کاراکتر باشد"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمزهای عبور با یکدیگر مطابقت ندارند",
    path: ["confirmPassword"],
  });

// Type inference
type IAdminGeneralInfoForm = z.infer<typeof AdminGeneralInfoSchema>;
type IAdminPasswordManagementForm = z.infer<
  typeof AdminPasswordManagementSchema
>;

export {
  CreateCommentSchema,
  LoginSchema,
  ForgotPasswordSchema,
  ForgotPasswordAuthenticationSchema,
  ForgotPasswordSmsVerificationSchema,
  ForgotPasswordResetPasswordSchema,
  RegisterSchema,
  EditPatientProfileSchema,
  ReserveAppointmentSchema,
  ParsizTebReceiveTurnSchema,
  DrMeetReceiveTurnSchema,
  ReserveTimeSchema,
  AddShiftSchema,
  AddBlogSchema,
  EditBlogSchema,
  AddSliderSchema,
  EditSliderSchema,
  EditDoctorProfileSchema,
  CenterRegisterSchema,
  AddCenterServiceByAdminSchema,
  CenterGeneralInfoSchema,
  CenterPictureSchema,
  AddInsuranceSchema,
  AddExpertiseSchema,
  AddCenterTypeSchema,
  AddProvinceSchema,
  AddCitySchema,
  EditCitySchema,
  AddDoctorToCenterSchema,
  EditDoctorToCenterSchema,
  WorkPlaceSchema,
  CreateBlogCommentSchema,
  AddFeedbackSchema,
  AddMedicalFileSchema,
  LocationSchema,
  AddLayoutItemSchema,
  PasswordManagementSchema,
  CenterSettingsSchema,
  PaySchema,
  AddCenterDepartmentSchema,
  OtpAuthSchema,
  OtpAuthLoginSchema,
  OtpAuthRegisterSchema,
  AdminSettingsSchema,
  AddDoctorTariffSchema,
  AddQASchema,
  AddLicenseSchema,
  UpdateCenterLicenseSchema,
  RequestConsultationSchema,
  AddConsultationSchema,
  AdminGeneralInfoSchema,
  AdminPasswordManagementSchema,
  type IAdminGeneralInfoForm,
  type IAdminPasswordManagementForm,
};
