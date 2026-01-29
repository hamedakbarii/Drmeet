"use client";

import { useState } from "react";
import Image from "next/image";

import { WorkPlaceModal } from "@/common/ui/workPlaceModal";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { OtpAuth } from "./otpAuth";
import { OtpAuthLogin } from "./otpAuthLogin";
import { Auth } from "./auth";
import { ButtonUI } from "@/common/ui/buttonUI";
import { ICONS } from "@/constants/icons";
import { TooltipUI } from "@/common/ui/tooltipUI";
import Link from "next/link";

export enum Steps {
  Auth,
  OtpAuth,
  OtpAuthLogin,
}

export const LoginSection = () => {
  const { dispatchToken, dispatchWorkPlace } = useAppCookieStore((s) => s);
  const { dispatchUserInfo } = useAppLocalStorageStore((s) => s);

  const [steps, setSteps] = useState(Steps.OtpAuth);
  const [nationalCode, setNationalCode] = useState("");
  const [showWorkPlace, setShowWorkPlace] = useState(false);

  const onChangeStep = (step: Steps, nationalCode?: string) => {
    setSteps(step);
    if (nationalCode) setNationalCode(nationalCode);
  };

  const renderForms = () => {
    switch (steps) {
      case Steps.Auth:
        return (
          <>
            <div className="flex justify-between">
              <div className="!space-y-1">
                <p className="text-2xl font-bold">به دکترمیت خوش آمدید!</p>
                <small className="text-base">
                  اطلاعات کاربری خود رو وارد نمائید
                </small>
              </div>
              <TooltipUI title="خانه" placement="top">
                <Link href="/">
                  <ButtonUI
                    color="inherit"
                    className="!size-fit !min-w-fit !px-3 !py-2 !shadow-none !border-none"
                  >
                    <ICONS.House className="size-5" />
                  </ButtonUI>
                </Link>
              </TooltipUI>
            </div>
            <div className="my-3">
              <Auth
                onChangeStep={setSteps}
                onComplete={() => setShowWorkPlace(true)}
              />
            </div>
          </>
        );
      case Steps.OtpAuth:
        return (
          <>
            <div className="flex justify-between">
              <div className="!space-y-1">
                <p className="text-2xl font-bold">به دکترمیت خوش آمدید!</p>
                <small className="text-base">کد ملی خود رو وارد نمائید</small>
              </div>
              <TooltipUI title="خانه" placement="top">
                <Link href="/">
                  <ButtonUI
                    color="inherit"
                    className="!size-fit !min-w-fit !px-3 !py-2 !shadow-none !border-none"
                  >
                    <ICONS.House className="size-5" />
                  </ButtonUI>
                </Link>
              </TooltipUI>
            </div>
            <div className="my-3">
              <OtpAuth onChangeStep={onChangeStep} />
            </div>
          </>
        );
      case Steps.OtpAuthLogin:
        return (
          <>
            <div className="flex justify-between">
              <div className="!space-y-1">
                <p className="text-2xl font-bold">به دکترمیت خوش آمدید!</p>
                <small className="text-base">
                  کد تائید ارسال شده را وارد نمائید
                </small>
              </div>
              <TooltipUI title="خانه" placement="top">
                <Link href="/">
                  <ButtonUI
                    color="inherit"
                    className="!size-fit !min-w-fit !px-3 !py-2 !shadow-none !border-none"
                  >
                    <ICONS.House className="size-5" />
                  </ButtonUI>
                </Link>
              </TooltipUI>
            </div>
            <div className="my-3">
              <OtpAuthLogin
                nationalCode={nationalCode}
                onChangeStep={setSteps}
                onCompelete={() => setShowWorkPlace(true)}
              />
            </div>
          </>
        );
    }
  };

  const handleClose = () => {
    dispatchToken(null);
    dispatchUserInfo(null);
    dispatchWorkPlace(null);

    setShowWorkPlace(false);
  };

  return (
    <div className="space-y-2 w-full max-w-sm mx-auto">
      <div className="relative w-[70px] h-[80px]">
        <Image
          loading="eager"
          priority
          src="/images/logo.png"
          alt="logo"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
        />
      </div>
      {renderForms()}
      {showWorkPlace && <WorkPlaceModal redirect onClose={handleClose} />}
    </div>
  );
};
