import Image from "next/image";
import Link from "next/link";

import { NavbarMobile } from "./navbarMobile";
import { AuthButtons } from "../../components/authButtons";

export const Navbar = () => {
  return (
    <nav className="w-[100%] max-w-[1920px] fixed top-0 bg-white z-10 border-b-2 border-b-gray-200 flex flex-1 items-center justify-between gap-1 py-3.5 px-6 sm:py-0">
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

      <div className="flex items-center gap-1.5">
        <AuthButtons />
      </div>
    </nav>
  );
};
