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
import { ICONS } from "@/constants/icons";
import { DoctorCard } from "../sections/center/doctorCard";
import { Suspense } from "react";
import { DoctorVisitInfo } from "../sections/center/doctorVisitInfo";
import Image from "next/image";
import { Commnets } from "../sections/center/commnets";
import { MapUI } from "@/common/ui/map";
import { PictureTypesLabel } from "@/constants/enums";
import { PictureGallery } from "@/common/ui/pictureGallery";
import { CenterQA } from "../sections/center/centerQA";
import Link from "next/link";
import { CenterBlogsSlider } from "../sections/center/centerBlogsSlider";
import { Services } from "@/common/ui/services";

interface CenterViewProps {
  centerData: IGetCenterByIdResponse;
  doctorId?: string;
}

export const CenterView = ({ centerData, doctorId }: CenterViewProps) => {
  const { center, servicesAvailable } = centerData;
  const BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

  const generateCenterDoctorOptions = () => {
    if (!centerData.centerDoctors) return [];
    const doctors = centerData.centerDoctors;
    return doctors.map((d) => ({
      label: d.fullName,
      value: d.id,
      picture: d.picture,
    }));
  };

  // console.log("--center", center);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section*/}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />
        <div className="h-[200px]"></div>

        {/* Overlay Content */}
        <div className="absolute bottom-0 left-0 right-0 z-0 p-6 md:p-12 text-white">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="mr-20">
                <h1 className="text-3xl text-blue-700 md:text-4xl font-bold mb-2 drop-shadow-lg">
                  {centerData.center.name}
                </h1>
                <p className="text-white/90 text-lg md:text-xl flex items-center gap-2">
                  <MapPin size={20} />
                  {centerData.center.address || "آدرس ثبت نشده"}
                </p>
              </div>
              <div className="flex gap-3 flex-wrap ml-4">
                <div className="bg-white/20 backdrop-blur-md rounded-xl px-6 py-3 border border-white/30">
                  <p className="text-sm opacity-80 py-1">تاریخ تاسیس</p>
                  <p className="text-lg font-bold flex gap-2">
                    {centerData.center?.dateOfEstablishment}
                    <Calendar size={24} />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="container mx-auto px-4 -mt-8 relative z-0">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white rounded-2xl border border-slate-100 flex justify-around items-center">
            <div className="w-12 h-8 bg-orange-100 rounded-full flex items-center justify-center">
              <Calendar className="text-orange-600" size={24} />
            </div>
            <div className="flex flex-col justify-center items-center">
              <p className="text-sm text-slate-500">بخش ها</p>
              <p className="text-2xl font-bold text-slate-800">
                {centerData.centerDepartment?.length || "-"}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 flex justify-around items-center">
            <div className="w-12 h-8 bg-orange-100 rounded-full flex items-center justify-center">
              <Calendar className="text-orange-600" size={24} />
            </div>

            <div className="flex flex-col justify-center items-center">
              <p className="text-sm text-slate-500">تعداد پزشکان</p>
              <p className="text-2xl font-bold text-slate-800">
                {centerData.centerDoctors.length || "-"}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 flex justify-around items-center p-2">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="text-blue-600" size={24} />
            </div>

            <div className="flex flex-col justify-center items-center gap-2">
              <p className="text-sm text-slate-500">پزشکان متخصص</p>
              <p className="text-2xl font-bold text-slate-800">
                {centerData.centerDoctors.length}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 flex justify-around items-center">
            <div className="w-12 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <Award className="text-green-600" size={24} />
            </div>
            <div className="flex flex-col justify-center items-center">
              <p className="text-sm text-slate-500">بیمه‌های پایه</p>
              <p className="text-2xl font-bold text-slate-800">
                {centerData.contractedBasicInsurances?.length || 0}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 flex justify-around items-center">
            <div className="w-12 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <Shield className="text-purple-600" size={24} />
            </div>

            <div className="flex flex-col justify-center items-center">
              <p className="text-sm text-slate-500">بیمه‌های تکمیلی</p>
              <p className="text-2xl font-bold text-slate-800">
                {centerData.contractedSupplementalInsurances?.length || 0}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* slider */}
      <section className="w-[100%] mx-auto px-4 py-16">
        <CenterSliderSection
          name={centerData.center.name}
          mainPicture={centerData.center.mainPicture}
          sliders={centerData.centerSliders}
        />
      </section>

      {/* About  */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center">
          <img src="/images/about.png" alt="about" width={500} />

          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                درباره مرکز
              </h2>
            </div>
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100">
              <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                {center.description || "توضیحاتی برای این مرکز ثبت نشده است."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-b from-white to-slate-50/50">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            پزشکان مرکز
          </h2>
        </div>

        <div className="w-full flex gap-4">
          <div className="w-[55%]">
            <div className="bg-white rounded-3xl p-6 border border-slate-100 h-full w-full">
              {centerData.centerDoctors.length > 0 ? (
                <DoctorCard doctors={centerData.centerDoctors} />
              ) : (
                <div className="text-center py-12">
                  <Users size={48} className="text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">
                    پزشکی برای این مرکز ثبت نشده است
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="w-[45%]">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-6 border border-blue-100 sticky top-24">
              <Suspense
                fallback={
                  <div className="flex items-center justify-center gap-2 py-8">
                    <ICONS.Loader className="size-6 animate-spin text-blue-500" />
                    <p className="text-sm text-slate-600">
                      در حال دریافت اطلاعات...
                    </p>
                  </div>
                }
              >
                <DoctorVisitInfo
                  centerId={centerData.center.id}
                  selectedDoctorId={doctorId}
                  centerDoctorOptions={generateCenterDoctorOptions()}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Departments & Insurances */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Departments */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 h-[300px]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Stethoscope className="text-blue-600" size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">بخش‌ها</h3>
            </div>
            <div className="flex flex-wrap gap-2">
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

          {/* Basic Insurances */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 h-[300px]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Shield className="text-green-600" size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">
                بیمه‌های پایه
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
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

          {/* Supplemental Insurances */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 h-[300px]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <Award className="text-purple-600" size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">
                بیمه‌های تکمیلی
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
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
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto px-4 py-16">
        <div className="space-y-2 p-6 rounded-lg">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              خدمات قابل ارائه
            </h2>
          </div>

          <Services services={servicesAvailable?.map((s) => s.name) || []} />
        </div>
      </section>

      {/* Gallery */}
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

      {/* Biography */}
      <section className="container mx-auto px-4 py-16">
        <div className="space-y-2 p-6 rounded-lg">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              بیوگرافی
            </h2>
          </div>
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100">
            <p className="text-slate-600 leading-relaxed text-base md:text-lg">
              {center.description || "توضیحاتی برای این مرکز ثبت نشده است."}
            </p>
          </div>
        </div>
      </section>

      {/* Q&A */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-around items-center">
          <div className="w-[800px]">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                سوالات متداول
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100">
              <CenterQA centerId={center.id} />
            </div>
          </div>

          <img src="/images/2121.png" alt="Q&A" width={500} />
        </div>
      </section>

      {/* Location */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-b from-white to-slate-50/50">
        <div className="flex items-center justify-around">
          <img src="/images/location.png" alt="location" width={500} />

          <div className="w-[40%] ml-5">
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

      {/* Blogs */}
      <section className="container mx-auto px-4 py-16">
        <div className=" px-6 py-20 rounded-lg">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              مقالات
            </h2>
          </div>

          <CenterBlogsSlider centerId={center.id} />
        </div>
      </section>

      {/* Comments */}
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

      {/* Socials */}
      <section className="container mx-auto">
        <div className="w-full flex justify-center items-center gap-10">
          <Link href={"/"}>
            <ICONS.Send
              size={24}
              className="text-slate-400 transition-colors mt-4"
            />
          </Link>
          <Link href={"/"}>
            <ICONS.Mail
              size={24}
              className="text-slate-400 transition-colors mt-4"
            />
          </Link>
          <Link href={"/"}>
            <ICONS.Send
              size={24}
              className="text-slate-400 transition-colors mt-4"
            />
          </Link>
          <Link href={"/"}>
            <ICONS.Mail
              size={24}
              className="text-slate-400 transition-colors mt-4"
            />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative mt-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>

        <div className="relative container mx-auto px-4 py-16">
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
              <p>طراحی و توسعه توسط شرکت راهکارهای ارتباط سبز</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
