"use client";

import Link from "next/link";
import { FC } from "react";

// Types
interface ContactInfo {
  label: string;
  value: string;
  icon: string;
}

interface NavLink {
  name: string;
  href: string;
}

interface SocialLink {
  name: string;
  icon: string;
  href: string;
}

const Footer: FC = () => {
  const currentYear: number = new Date().getFullYear();

  const quickLinks: NavLink[] = [
    { name: "خانه", href: "/" },
    // { name: "تعیین نوبت", href: "/appointment" },
    { name: "مراکز درمانی", href: "/centers" },
    { name: "پزشکان", href: "/doctors" },
    // { name: "تماس با ما", href: "/contact" },
  ];

  const services: NavLink[] = [
    { name: "نوبت دهی آنلاین", href: "/services/online-appointment" },
    { name: "مشاوره تلفنی", href: "/services/phone-consultation" },
    { name: "ویزیت در منزل", href: "/services/home-visit" },
    { name: "پزشکی از راه دور", href: "/services/telemedicine" },
    // { name: "آزمایشگاه آنلاین", href: "/services/lab-results" },
  ];

  const contactInfo: ContactInfo[] = [
    { label: "آدرس", value: "تهران، خیابان ولیعصر، پلاک ۱۲۳", icon: "📍" },
    { label: "تلفن", value: "۰۲۱-۱۲۳۴۵۶۷۸", icon: "📞" },
    // { label: "ایمیل", value: "info@doctormeet.ir", icon: "✉️" },
    { label: "ساعات کاری", value: "شنبه تا پنجشنبه ۸ الی ۱۶", icon: "🕒" },
  ];

  // const socialLinks: SocialLink[] = [
  //   { name: "اینستاگرام", icon: "📷", href: "https://instagram.com" },
  //   { name: "لینکدین", icon: "🔗", href: "https://linkedin.com" },
  //   { name: "تلگرام", icon: "✈️", href: "https://t.me" },
  //   { name: "واتساپ", icon: "💬", href: "https://wa.me" },
  // ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white mt-auto">
      {/* Wave Effect */}
      <div className="relative">
        <svg
          className="absolute top-0 w-full text-slate-900 -translate-y-full"
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 64L60 69.3C120 75 240 85 360 80C480 75 600 53 720 48C840 43 960 53 1080 64C1200 75 1320 85 1380 90.7L1440 96V0H1380C1320 0 1200 0 1080 0C960 0 840 0 720 0C600 0 480 0 360 0C240 0 120 0 60 0H0V64Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Logo & About Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src="/images/logo.png" alt="logo" className="size-20" />
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              سامانه هوشمند نوبت‌دهی آنلاین مراکز درمانی. با دکتر میت، بهترین
              پزشکان را در نزدیکترین مرکز درمانی به خود پیدا کنید.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white border-r-2 border-blue-500 pr-3">
              لینک‌های سریع
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-blue-400 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      ◀
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          {/* <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white border-r-2 border-blue-500 pr-3">
              خدمات ما
            </h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-slate-300 hover:text-blue-400 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      ◀
                    </span>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white border-r-2 border-blue-500 pr-3">
              تماس با ما
            </h3>
            <ul className="space-y-3">
              {contactInfo.map((info, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-slate-300"
                >
                  <span className="text-blue-400 text-lg">{info.icon}</span>
                  <div className="flex-1">
                    <p className="text-xs text-slate-400">{info.label}</p>
                    <p className="text-sm">{info.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-8 pt-6 border-t border-slate-700/50 text-center">
          <p className="text-slate-400 text-sm">
            © {currentYear} دکتر میت | تمامی حقوق مادی و معنوی این وب‌سایت محفوظ
            است.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
