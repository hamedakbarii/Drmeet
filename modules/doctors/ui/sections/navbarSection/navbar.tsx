import Image from "next/image";
import Link from "next/link";

import { NavbarMobile } from "./navbarMobile";
import { AuthButtons } from "../../components/authButtons";

export const Navbar = () => {
  return (
    <nav className="w-[100%] fixed top-0 bg-white z-20 border-b-2 border-b-gray-200">
      <div className="w-[75%] mx-auto flex justify-between">
        <NavbarMobile />
        <Link href="/" className="hidden sm:inline-block mr-10">
          <Image
            src={"/images/logo.png"}
            alt="logoImg"
            width={55}
            height={55}
            className="w-auto h-auto"
          />
        </Link>

        <div className="flex items-center gap-1.5">
          <AuthButtons />
        </div>
      </div>
    </nav>
  );
};
