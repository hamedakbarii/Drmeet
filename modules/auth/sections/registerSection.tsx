import Image from "next/image";
import Link from "next/link";

import { ButtonUI } from "@/components/ui/buttonUI";

import { RegisterForm } from "../components/registerForm";


export const RegisterSection = () => {
  return (
    <div className="flex items-center justify-between h-full">
      {/* Form section */}
      <div className="flex flex-col gap-5 lg:gap-10 h-full w-full max-w-sm lg:max-w-lg mx-auto">
        <div className="relative w-[100px] h-[120px] mx-auto">
          <Image
            loading="eager"
            priority
            src="/images/logo.png"
            alt="logo"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          />
        </div>
        <RegisterForm />
        <div className="flex justify-center lg:justify-start w-full mt-auto">
          <Link href="/login" className="w-full lg:w-fit">
            <ButtonUI className="!w-full lg:!w-fit !shadow-none !bg-transparent hover:!bg-gray-100 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2">
              ورود
            </ButtonUI>
          </Link>
        </div>
      </div>
      {/* Image section */}
      <div className="hidden lg:block relative w-[500px] h-[450px]">
        <Image
          loading="eager"
          priority
          src={"/images/online-medical.png"}
          alt="login"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          fill
          className="object-fill"
        />
      </div>
    </div>
  );
};
