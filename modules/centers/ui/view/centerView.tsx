"use client";

import { CenterSliderSection } from "../sections/center/centerSliderSection";
import { IGetCenterByIdResponse } from "../../services/models/IGetCenterByIdResponse";
import {
  Building2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Award,
  Users,
  Clock,
  Calendar,
  Stethoscope,
  Shield,
} from "lucide-react";
import Image from "next/image";
// import { Commnets } from "../sections/center/commnets";
import { MapUI } from "@/common/ui/map";
import { PictureTypesLabel } from "@/constants/enums";
import { PictureGallery } from "@/common/ui/pictureGallery";
import { CenterQA } from "../sections/center/centerQA";
import Link from "next/link";
import Blogs from "../sections/center/blogs";
import Doctors from "../sections/center/doctors/doctors";
import moment from "jalali-moment";
import ServicesPage from "../sections/center/services";
import { GetCenterHomePageSetting } from "@/modules/dashboard/ui/components/settings/service";

import About from "../sections/center/about";
import { useEffect, useState } from "react";
import IcenterSetting from "@/modules/dashboard/ui/components/settings/service/types";
import toast from "react-hot-toast";
import Portfolio from "../sections/center/portfolio";
import { WorkingHours } from "../sections/center/workingHours";
import { ICONS } from "@/constants/icons";
import { TooltipUI } from "@/common/ui/tooltipUI";

interface CenterViewProps {
  centerData: IGetCenterByIdResponse;
  doctorId?: string;
}

export const CenterView = ({ centerData, doctorId }: CenterViewProps) => {
  const { center, servicesAvailable } = centerData;
  const BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

  const centerId = center.id;

  const [settings, setSettings] = useState<IcenterSetting | null>(null);

  // console.log("centerData", centerData);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await GetCenterHomePageSetting({ centerId });
        setSettings(data);
      } catch (error) {
        console.error("Error fetching settings:", error);
        toast.error("خطا در دریافت تنظیمات");
      } finally {
      }
    };

    fetchSettings();
  }, [centerId]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white relative flex flex-col justify-between">
      {settings?.articlesIsActive === false &&
        settings?.biographyIsActive === false &&
        settings?.centerInfoIsActive === false &&
        settings?.centerStatisticsIsActive === false &&
        settings?.commentsIsActive === false &&
        settings?.departmentIsActive === false &&
        settings?.doctorsIsActive === false &&
        settings?.frequentlyQuestionIsActive === false &&
        settings?.imageGalleryIsActive === false &&
        settings?.insuranceIsActive === false &&
        settings?.locationIsActive === false &&
        settings?.supplementaryIsActive === false && (
          <div className="flex flex-col gap-2 justify-center items-center p-6 border border-slate-100 rounded-xl shadow-xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">
            <p className="text-justify">
              هیچ اطلاعاتی برای نمایش وجود ندارد. در صورتی که مدیر مرکز هستید،
              با مراجعه به پنل مرکز نسبت به تنظیم چیدمان جهت نمایش اقدام نمایید.
            </p>

            <Link
              href={"/login"}
              className="bg-primary px-4 py-2 text-white rounded-xl text-sm"
            >
              ورود به پنل مرکز
            </Link>
          </div>
        )}

      {/* Hero Section*/}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />
        <div className="h-[200px]"></div>

        {/* Overlay Content */}
        <div className="absolute bottom-0 left-0 right-0 z-0 p-6 md:p-12 text-white">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-center items-center md:items-end md:justify-between gap-4">
              <div className="mr-10 md:mr-20">
                <h1 className="text-xl text-blue-700 md:text-4xl font-bold mb-2 drop-shadow-lg">
                  {centerData.center.name}
                </h1>
                <p className="text-white/90 text-sm md:text-xl flex items-center gap-2">
                  <MapPin size={20} />
                  {centerData.center.address || "آدرس ثبت نشده"}
                </p>
              </div>

              <div className="flex gap-3 flex-wrap ml-4">
                <div className="bg-white/20 backdrop-blur-md rounded-xl px-6 py-3 border border-white/30">
                  <p className="text-sm opacity-80 py-1">تاریخ تاسیس</p>
                  <p className="text-lg font-bold flex gap-2">
                    {centerData.center.dateOfEstablishment
                      ? moment(centerData.center.dateOfEstablishment).format(
                          "jYYYY/jM/jD",
                        )
                      : "ثبت نشده"}
                    <Calendar size={24} />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="container mx-auto px-4 -mt-4 md:-mt-8 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {/* Department */}
          <div className="group bg-white rounded-2xl border border-slate-100 flex items-center gap-3 p-3 md:p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-orange-200 transition-colors">
              <Calendar className="text-orange-600" size={20} />
            </div>
            <div className="flex flex-col min-w-0">
              <p className="text-[10px] md:text-sm text-slate-500 truncate">
                بخش‌ها
              </p>
              <p className="text-lg md:text-2xl font-bold text-slate-800 group-hover:text-orange-600 transition-colors">
                {centerData.centerDepartment?.length || "-"}
              </p>
            </div>
          </div>

          {/* Doctors Count */}
          <div className="group bg-white rounded-2xl border border-slate-100 flex items-center gap-3 p-3 md:p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
              <Users className="text-blue-600" size={20} />
            </div>
            <div className="flex flex-col min-w-0">
              <p className="text-[10px] md:text-sm text-slate-500 truncate">
                تعداد پزشکان
              </p>
              <p className="text-lg md:text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                {centerData.centerDoctors.length || "-"}
              </p>
            </div>
          </div>

          {/* Specialists */}
          <div className="group bg-white rounded-2xl border border-slate-100 flex items-center gap-3 p-3 md:p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-purple-200 transition-colors">
              <Award className="text-purple-600" size={20} />
            </div>
            <div className="flex flex-col min-w-0">
              <p className="text-[10px] md:text-sm text-slate-500 truncate">
                متخصصان
              </p>
              <p className="text-lg md:text-2xl font-bold text-slate-800 group-hover:text-purple-600 transition-colors">
                {centerData.centerDoctors.length || "-"}
              </p>
            </div>
          </div>

          {/* Basic Insurances */}
          <div className="group bg-white rounded-2xl border border-slate-100 flex items-center gap-3 p-3 md:p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
              <Shield className="text-green-600" size={20} />
            </div>
            <div className="flex flex-col min-w-0">
              <p className="text-[10px] md:text-sm text-slate-500 truncate">
                بیمه‌های پایه
              </p>
              <p className="text-lg md:text-2xl font-bold text-slate-800 group-hover:text-green-600 transition-colors">
                {centerData.contractedBasicInsurances?.length || 0}
              </p>
            </div>
          </div>

          {/* Supplemental Insurances */}
          <div className="group bg-white rounded-2xl border border-slate-100 flex items-center gap-3 p-3 md:p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default col-span-2 sm:col-span-1">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-200 transition-colors">
              <Award className="text-indigo-600" size={20} />
            </div>
            <div className="flex flex-col min-w-0">
              <p className="text-[10px] md:text-sm text-slate-500 truncate">
                بیمه‌های تکمیلی
              </p>
              <p className="text-lg md:text-2xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                {centerData.contractedSupplementalInsurances?.length || 0}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* slider */}
      {settings?.sliderIsActive && (
        <section className="w-[100%] mx-auto px-4 py-16">
          <CenterSliderSection
            name={centerData.center.name}
            mainPicture={centerData.center.mainPicture}
            sliders={centerData.centerSliders}
          />
        </section>
      )}

      {settings?.centerInfoIsActive && <About center={center} />}

      {settings?.doctorsIsActive && (
        <Doctors centerData={centerData} doctorId={doctorId} />
      )}

      {/* Departments & Insurances */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Departments */}
          {settings?.departmentIsActive && (
            <div className="bg-white rounded-3xl p-8 border border-slate-100 h-auto min-h-[300px]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Stethoscope className="text-blue-600" size={22} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">بخش‌ها</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {centerData.centerDepartment?.map((d) => (
                  <span
                    key={d.departmentId}
                    className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm font-medium"
                  >
                    {d.departmentName}
                  </span>
                )) || <span className="text-slate-400">بخشی ثبت نشده</span>}
              </div>
            </div>
          )}

          {/* Basic Insurances */}
          {settings?.insuranceIsActive && (
            <div className="bg-white rounded-3xl p-8 border border-slate-100 h-auto min-h-[300px]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <Shield className="text-green-600" size={22} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">
                  بیمه‌های پایه
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {centerData.contractedBasicInsurances?.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-xl"
                  >
                    <div className="relative size-8 rounded-full overflow-hidden border-2 border-white shadow-sm">
                      <Image
                        fill
                        src={BASE_URL + c.picture}
                        alt={c.name}
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <span className="text-sm font-medium text-green-700">
                      {c.name}
                    </span>
                  </div>
                )) || <span className="text-slate-400">بیمه‌ای ثبت نشده</span>}
              </div>
            </div>
          )}

          {/* Supplemental Insurances */}
          {settings?.supplementaryIsActive && (
            <div className="bg-white rounded-3xl p-8 border border-slate-100 h-auto min-h-[300px]">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Award className="text-purple-600" size={22} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">
                  بیمه‌های تکمیلی
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {centerData.contractedSupplementalInsurances?.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-xl"
                  >
                    <div className="relative size-8 rounded-full overflow-hidden border-2 border-white shadow-sm">
                      <Image
                        fill
                        src={BASE_URL + c.picture}
                        alt={c.name}
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <span className="text-sm font-medium text-purple-700">
                      {c.name}
                    </span>
                  </div>
                )) || <span className="text-slate-400">بیمه‌ای ثبت نشده</span>}
              </div>
            </div>
          )}
        </div>
      </section>

      {settings?.servicesIsActive && (
        <ServicesPage
          servicesAvailable={servicesAvailable}
          centerData={centerData}
        />
      )}

      {/* Gallery */}
      {settings?.imageGalleryIsActive && (
        <section className="container mx-auto px-4 py-16 bg-gradient-to-b from-slate-50/50 to-white">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              گالری تصاویر
            </h2>
          </div>
          <div className="bg-white rounded-3xl py-20 border border-slate-100">
            <PictureGallery
              pictures={centerData.picture.map((p) => ({
                picture: p.picture,
                caption: PictureTypesLabel[p.pictureType],
              }))}
            />
          </div>
        </section>
      )}

      {/* Biography */}
      {settings?.biographyIsActive && (
        <section className="container mx-auto px-4 py-16">
          <div className="space-y-2 p-6 rounded-lg">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                بیوگرافی
              </h2>
            </div>
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100">
              <p className="text-slate-600 leading-relaxed text-base md:text-lg text-justify">
                {center.bio || "توضیحاتی برای این مرکز ثبت نشده است."}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Portfolio */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-b from-white to-slate-50/50">
        <div className="w-full ml-5">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              نمونه کار
            </h2>

            <Link href={"/centers-portfolios"}>
              <TooltipUI title="نمایش همه نمونه کارها">
                <ICONS.ChevronLeft className="cursor-pointer text-gray-500" />
              </TooltipUI>
            </Link>
          </div>

          <Portfolio centerId={center.id} />
        </div>
      </section>

      {/* Q&A */}
      {settings?.frequentlyQuestionIsActive && (
        <section className="container mx-auto px-4 py-20">
          <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-8 lg:gap-12">
            {/* Content */}
            <div className="w-full lg:w-3/5 xl:w-[60%]">
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <div className="w-1 h-6 md:h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-800">
                  سوالات متداول
                </h2>
              </div>

              <div className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 lg:p-8 border border-slate-100 shadow-lg">
                <CenterQA centerId={center.id} />
              </div>
            </div>

            {/* Image */}
            <div className="w-full lg:w-2/5 xl:w-[35%] flex justify-center lg:justify-end">
              <div className="relative w-48 sm:w-56 md:w-72 lg:w-full max-w-[400px] aspect-square">
                <img
                  src="/images/2121.png"
                  alt="سوالات متداول"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Location */}
      {settings?.locationIsActive && (
        <section className="container mx-auto px-4 py-16 bg-gradient-to-b from-white to-slate-50/50">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-around">
            {/* <img src="/images/location.png" alt="location" width={500} /> */}
            <Image
              src="/images/location.png"
              alt="موقعیت مکانی"
              width={500}
              height={400}
              className="object-contain"
            />

            <div className="w-full lg:w-[40%] ml-5">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
                <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                  موقعیت مکانی
                </h2>
              </div>

              <div className="bg-white rounded-3xl overflow-hidden border border-slate-100">
                <div className="h-[400px]">
                  {centerData.center.location?.latitude &&
                  centerData.center.location?.longitude &&
                  centerData.center.location.latitude !== 0 &&
                  centerData.center.location.longitude !== 0 ? (
                    <MapUI
                      coordination={{
                        lat: centerData.center.location.latitude,
                        lng: centerData.center.location.longitude,
                      }}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full bg-gradient-to-br from-blue-50 to-indigo-50 flex-col gap-4 p-8">
                      <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
                        <MapPin size={48} className="text-blue-400" />
                      </div>
                      <p className="text-lg font-medium text-slate-600">
                        موقعیت مکانی ثبت نشده
                      </p>
                      {centerData.center.address && (
                        <>
                          <p className="text-sm text-slate-400 text-center max-w-md">
                            {centerData.center.address}
                          </p>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                              centerData.center.address,
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30"
                          >
                            <MapPin size={18} />
                            مشاهده در نقشه
                          </a>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* blogs */}
      {settings?.articlesIsActive && <Blogs centerId={center.id} />}

      {/* Comments */}
      {/* {settings?.commentsIsActive && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              نظرات
            </h2>
          </div>
          <Commnets
            centerId={centerData.center.id}
            headerTitle="تجربه خود را با ما به اشتراک بگذارید"
            headerSubtitle="کیفیت درمان، مدت زمان درمان، داروهای مصرفی و نحوه برخورد کارکنان"
          />
        </section>
      )} */}

      {/* Socials */}
      {settings?.socialIsActive && (
        <section className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-right">
                <h3 className="text-xl font-bold text-gray-800">
                  ما را در شبکه‌های اجتماعی دنبال کنید
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                  با ما همراه باشید و از آخرین اخبار مطلع شوید
                </p>
              </div>

              <div className="flex justify-center items-center gap-3">
                <Link
                  href="/"
                  aria-label="Facebook"
                  className="group relative w-14 h-14 rounded-full bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                >
                  <Image
                    src="/images/socials/facebook.png"
                    alt="Facebook"
                    width={30}
                    height={30}
                    className="object-contain"
                  />
                </Link>

                <Link
                  href="/"
                  aria-label="Instagram"
                  className="group relative w-14 h-14 rounded-full bg-gray-50 hover:bg-pink-50 border border-gray-200 hover:border-pink-200 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                >
                  <Image
                    src="/images/socials/instagram.png"
                    alt="Instagram"
                    width={30}
                    height={30}
                    className="object-contain"
                  />
                </Link>

                <Link
                  href="/"
                  aria-label="WhatsApp"
                  className="group relative w-14 h-14 rounded-full bg-gray-50 hover:bg-green-50 border border-gray-200 hover:border-green-200 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                >
                  <Image
                    src="/images/socials/whatsapp.png"
                    alt="WhatsApp"
                    width={30}
                    height={30}
                    className="object-contain"
                  />
                </Link>

                <Link
                  href="/"
                  aria-label="Telegram"
                  className="group relative w-14 h-14 rounded-full bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                >
                  <Image
                    src="/images/socials/telegram.png"
                    alt="Telegram"
                    width={30}
                    height={30}
                    className="object-contain"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Working Hours */}
      <WorkingHours centerId={centerId} />

      {/* Footer */}
      <footer className="relative mt-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>

        <div className="relative container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <img
                    src="/images/logo.png"
                    alt="logo"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold">{centerData.center.name}</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                ارائه بهترین خدمات درمانی با کادری مجرب و متخصص
              </p>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                اطلاعات تماس
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-slate-300 hover:text-white transition-colors">
                  <MapPin size={18} className="text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-sm">{centerData.center.address || "-"}</p>
                </div>
                <div className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                  <Phone size={18} className="text-blue-400 shrink-0" />
                  <p className="text-sm">{centerData.center.phone || "-"}</p>
                </div>
                <div className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                  <Mail size={18} className="text-blue-400 shrink-0" />
                  <p className="text-sm break-all">
                    {centerData.center.email || "-"}
                  </p>
                </div>
              </div>
            </div>

            {/* Center Info */}
            <div>
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                اطلاعات مرکز
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                  <Globe size={18} className="text-blue-400 shrink-0" />
                  <p className="text-sm break-all">
                    {centerData.center.webSite || "-"}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                  <Building2 size={18} className="text-blue-400 shrink-0" />
                  <p className="text-sm">
                    {centerData.center.dateOfEstablishment || "-"}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors">
                  <Clock size={18} className="text-blue-400 shrink-0" />
                  <p className="text-sm">همه روزه - ۸ صبح تا ۸ شب</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                دسترسی سریع
              </h4>
              <div className="space-y-2">
                <a
                  href="#"
                  className="block text-slate-300 hover:text-white transition-colors text-sm"
                >
                  درباره ما
                </a>
                <a
                  href="#"
                  className="block text-slate-300 hover:text-white transition-colors text-sm"
                >
                  پزشکان
                </a>
                <a
                  href="#"
                  className="block text-slate-300 hover:text-white transition-colors text-sm"
                >
                  بیمه‌ها
                </a>
                <a
                  href="#"
                  className="block text-slate-300 hover:text-white transition-colors text-sm"
                >
                  تماس با ما
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="relative mt-12 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
              <p>© {new Date().getFullYear()} تمامی حقوق محفوظ است</p>
              <p>طراحی و توسعه توسط شرکت راهکارهای ارتباط سبز ( پارسیزطب )</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
