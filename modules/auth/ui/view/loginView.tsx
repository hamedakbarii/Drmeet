import Image from "next/image";

import { LoginSection } from "../sections/login";
import Script from "next/script";

export const LoginView = () => {
  return (
    <div className="h-full flex items-center justify-between">
      {/* Image section */}
      <div className="hidden relative w-[500px] h-[550px] rounded-sm lg:flex items-center justify-center overflow-hidden">
        <Image
          loading="eager"
          priority
          src={"/images/login.jpg"}
          alt="login"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          fill
          className="object-fill"
        />
      </div>
      {/* Form section */}
      <LoginSection />
    </div>
  );
};
