import Image from "next/image";
import Link from "next/link";

import { NavbarMobile } from "./navbarMobile";

export const Navbar = () => {
  return (
    <nav className="w-[100%] max-w-[1920px] fixed top-0 bg-white z-30 border-b-2 border-b-gray-200 flex flex-1 items-center justify-between gap-1 p-6 sm:py-0">
      <NavbarMobile />
      <Link href="/" className="hidden sm:inline-block">
        <Image
          src={"/images/logo.png"}
          alt="logoImg"
          width={60}
          height={60}
          className="w-auto h-auto"
          priority
        />
      </Link>
      <div className="space-x-2">
        <Link
          href="/login"
          className="w-full md:w-auto text-center px-5 py-1 text-primary hover:text-primary/80 border hover:bg-gray-100/80 border-primary hover:border-primary/80 rounded-lg transition-colors ease-out duration-300"
        >
          ورود
        </Link>
        <Link
          href="/register"
          className="w-full md:w-auto text-center px-5 py-1 bg-primary hover:bg-primary/80 text-gray-50 hover:text-gray-50/80 border border-primary hover:border-primary/80 rounded-lg transition-colors ease-out duration-300"
        >
          ثبت نام
        </Link>
      </div>
    </nav>
  );
};
