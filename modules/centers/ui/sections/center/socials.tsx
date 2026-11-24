import Image from "next/image";
import Link from "next/link";
import React from "react";

const Socials = () => {
  return (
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
  );
};

export default Socials;
