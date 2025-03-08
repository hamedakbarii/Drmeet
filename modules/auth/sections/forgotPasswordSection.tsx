import Link from "next/link";
import Image from "next/image";

import { ButtonUI } from "@/components/ui/buttonUI";

import { ForgotPasswordForm } from "../components/forgotPasswordForm";

export const ForgotPasswordSection = () => {
  return (
    <div className="flex items-center justify-between h-full">
      {/* Form section */}
      <div className="flex flex-col justify-between gap-2 h-full w-full max-w-sm lg:max-w-sm mx-auto">
        <div className="relative w-[100px] h-[120px] mx-auto">
          <Image
            priority
            src="/images/logo.png"
            alt="logo"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          />
        </div>
        <ForgotPasswordForm />
        <div className="flex flex-row items-center justify-between w-full mt-auto">
          <Link href="/login">
            <ButtonUI className="!shadow-none !bg-transparent hover:!bg-gray-50 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2">
              ورود
            </ButtonUI>
          </Link>
          <div className="hidden lg:block w-0.5 h-4 bg-gray-500" />
          <Link href="/register">
            <ButtonUI className="!shadow-none !bg-transparent hover:!bg-gray-50 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2">
              ثبت نام
            </ButtonUI>
          </Link>
        </div>
      </div>
      {/* Image section */}
      <div className="hidden lg:block relative w-[500px] h-[450px]">
        <Image
          priority
          src={"/images/forgetPassword.png"}
          alt="login"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          fill
          className="object-fill"
        />
      </div>
    </div>
  );
};
