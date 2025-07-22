import Image from "next/image";

import { toPersianDigits } from "@/lib/dateTimeHelper";

import { CarouselProvider } from "@/common/providers/carouselProvider";
import { Stars } from "@/common/ui/stars";
import { TooltipUI } from "@/common/ui/tooltipUI";

import { Commnets } from "./commnets";
import { BlogItem } from "./blogItem";

import { ICONS } from "@/constants/icons";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface DoctorInfoProps {
  doctor: IGetDoctorByIdResponse;
}

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 4,
  },
  desktop: {
    breakpoint: { max: 1920, min: 1280 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1280, min: 640 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 640, min: 0 },
    items: 1,
  },
};

export const DoctorInfo = ({ doctor }: DoctorInfoProps) => {
  const doctorInfos = [
    {
      id: 1,
      label: "شماره نظام پزشکی",
      value: toPersianDigits(doctor.medicalSystemCode ?? "549651299766"),
      icon: ICONS.IdCard,
    },
    {
      id: 2,
      label: "سوابق تحصیلی",
      value: doctor.experienceYears || (4).toLocaleString("fa-IR"),
      icon: ICONS.Graduation,
    },
    {
      id: 3,
      label: "مدرک تحصیلی",
      value: doctor.degree || "متخصص بینایی شهید بهشتی",
      icon: ICONS.Knowledge,
    },
    {
      id: 4,
      label: "بیمارستان ها",
      value: doctor.centers.map((c) => c.name).join("، "),
      icon: ICONS.Hospital,
    },
    {
      id: 5,
      label: "نظرات ثبت شده",
      value: doctor.commentsSubmittedCount || (300).toLocaleString("fa-IR"),
      icon: ICONS.Chat,
    },
    {
      id: 6,
      label: "منطقه",
      value: doctor.address || "تهران، تجریش",
      icon: ICONS.Location,
    },
  ];

  return (
    <section className="col-span-1 lg:col-span-2 h-full max-h-fit space-y-10">
      <div className="bg-gray-100 rounded-xl p-2 space-y-3">
        <div className="flex justify-between sm:justify-start sm:px-0 sm:gap-5 px-10">
          <div className="!space-y-2 w-fit">
            <div className="relative">
              <Image
                src={
                  doctor.picture
                    ? "data:image/png;base64," + doctor.picture
                    : "/images/doctorAvatar/men.png"
                }
                alt="doctor-img"
                width={100}
                height={100}
              />
            </div>
            <div className="flex items-center justify-center">
              <Stars doctorId={doctor.id} defaultRate={doctor.gender} />
            </div>
          </div>
          <div className="space-y-2">
            <p className="w-fit text-gray-50 text-sm bg-[#0095de] rounded-full px-3 py-1.5">
              {doctor.bio || "جراح و متخصص قلب"}
            </p>
            <p className="font-semibold">{doctor.fullName}</p>
            <p className="text-gray-500">{doctor.expertiseName}</p>
            <TooltipUI title="تعداد ویزیت ماه">
              <span className="flex items-center justify-start gap-1">
                <ICONS.User className="size-5" />
                <p className="text-lg">
                  {(doctor.visitCount || 10).toLocaleString("fa")}
                </p>
              </span>
            </TooltipUI>
          </div>
        </div>

        <div className="space-y-1 ">
          {doctorInfos.map(({ id, label, value, icon: Icon }) => (
            <div key={id}>
              <span className="text-gray-600 text-center">
                <Icon className="md:inline-block size-6 text-center mx-auto md:ml-2" />
                <p className="md:inline-block text-[17px]">{`${label} : ${value}`}</p>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg text-slate-700 font-semibold text-center">
          خدمات قابل ارائه
        </h2>
        <div className="flex flex-wrap items-center justify-start gap-3">
          {doctor.availableServices?.map((s) => (
            <span
              key={s}
              className="bg-sky-600 text-gray-50 text-base rounded-lg min-w-[100px] text-center px-4 py-2"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg text-slate-700 font-semibold text-center">
          مقالات
        </h2>

        <div className="">
          <CarouselProvider
            responsive={responsive}
            draggable
            rtl
            ssr
            keyBoardControl
            swipeable
            className="w-full max-w-xs mx-auto sm:mx-0 sm:max-w-full"
          >
            {Array.from({ length: 4 }).map((_, index) => (
              <BlogItem key={index} doctor={doctor} />
            ))}
          </CarouselProvider>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg text-slate-700 font-semibold text-center">
          بیوگرافی
        </h2>
        <div className="rounded-xl bg-gray-100 text-gray-600 text-justify px-7 py-5">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
          استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در
          ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و
          کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی
          در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می
          طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی
          الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این
          صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و
          شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای
          اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده
          قرار گیرد.
        </div>
      </div>

      <div className="border border-gray-200 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-slate-700">نظرات در مورد</h2>

        {/* {doctor.survey.map((s) => (
          <div key={s.id}>
            <div className="flex items-center justify-between text-base px-2 space-y-1">
              <p>{s.title}</p>
              <p>{s.score.toLocaleString("fa-IR")}%</p>
            </div>
            <Bar value={s.score} />
          </div>
        ))} */}
      </div>

      <Commnets doctorId={doctor.id} />
    </section>
  );
};
