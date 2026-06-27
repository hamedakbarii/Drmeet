"use client";

import { useEffect, useState } from "react";

import { getCenterGeneralInfos } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { ITabChildren, TabUI } from "@/common/ui/tabUI";

import { useEditProfileCtx } from "../../../context/editProfile";
import { GeneralInfoForm } from "./generalInfoForm";
import { PictureForm } from "./pictureForm";
import { LocationForm } from "./locationForm";
import { PasswordManagement } from "./passwordManagement";
import { LicenseForm } from "./licenseForm";

import {
  CenterProfile,
  CenterProfileLabel,
  ICenterProfileLabel,
} from "@/constants/enums";
import { IGetCenterGeneralInfosResponse } from "@/modules/dashboard/services/models/IGetCenterGeneralInfosResponse";
import { ICONS } from "@/constants/icons";
import BankCenterAccountsPage from "./centerBank";
import SocialMedia from "./socialMedia/socialMedia";

export const EditCenterProfileSection = () => {
  const {
    states: { currentTab, isLoading },
    actions: { setCurrentTab, setIsLoading },
  } = useEditProfileCtx();

  const [centerInfo, setCenterInfo] =
    useState<IGetCenterGeneralInfosResponse | null>(null);

  const { isPending: isUserInfoLoading, onSubmit: loadUserInfos } =
    useAbortableCall(
      async ({ signal }) => await getCenterGeneralInfos({ signal }),
      (data) => {
        setCenterInfo(data);
      },
      (error) => console.log("ERROR_IN_LOADING_CENTER_INFOS", error),
      setIsLoading,
    );

  const renderContent = () => {
    if (!centerInfo) return null;

    switch (currentTab) {
      case CenterProfile.GeneralInfo:
        return (
          <GeneralInfoForm
            centerInfo={{
              address: centerInfo.user.address,
              bio: centerInfo.user.bio,
              dateOfEstablishment: centerInfo.user.dateOfEstablishment,
              description: centerInfo.user.description,
              email: centerInfo.user.email,
              faxNumber: centerInfo.user.faxNumber,
              name: centerInfo.user.name,
              phone: centerInfo.user.phone,
              phoneNumber: centerInfo.user.phoneNumber,
              webSite: centerInfo.user.webSite,
              mainPicture: centerInfo.user.mainPicture,
              adminDisplayName: centerInfo.user.adminDisplayName,
            }}
            getUserInfo={loadUserInfos}
          />
        );

      case CenterProfile.Password:
        return <PasswordManagement />;

      case CenterProfile.Picture:
        return <PictureForm />;

      case CenterProfile.Location:
        return (
          <LocationForm
            coordination={{
              lat: centerInfo.user.location.latitude,
              lng: centerInfo.user.location.longitude,
            }}
            cityName={centerInfo.user.cityName}
            cityId={centerInfo.user.cityId}
            region={centerInfo.user.region}
            getUserInfo={loadUserInfos}
          />
        );
      case CenterProfile.Licence:
        return <LicenseForm centerId={centerInfo.user.id} />;
      case CenterProfile.CenterBank:
        return <BankCenterAccountsPage />;
      case CenterProfile.SocialMedia:
        return <SocialMedia />;

      default:
        return (
          <div className="w-full h-full flex text-center justify-center">
            گزینه‌ای را انتخاب کنید
          </div>
        );
    }
  };

  useEffect(() => {
    loadUserInfos();
  }, []);

  const tabs: ITabChildren<ICenterProfileLabel, CenterProfile>[] = [
    {
      label: CenterProfileLabel[CenterProfile.GeneralInfo],
      value: CenterProfile.GeneralInfo,
      disabled: isLoading,
    },
    {
      label: CenterProfileLabel[CenterProfile.Password],
      value: CenterProfile.Password,
      disabled: isLoading,
    },
    {
      label: CenterProfileLabel[CenterProfile.Picture],
      value: CenterProfile.Picture,
      disabled: isLoading,
    },
    {
      label: CenterProfileLabel[CenterProfile.CenterBank],
      value: CenterProfile.CenterBank,
      disabled: isLoading,
    },
    {
      label: CenterProfileLabel[CenterProfile.Location],
      value: CenterProfile.Location,
      disabled: isLoading,
    },
    {
      label: CenterProfileLabel[CenterProfile.Licence],
      value: CenterProfile.Licence,
      disabled: isLoading,
    },
    {
      label: CenterProfileLabel[CenterProfile.SocialMedia],
      value: CenterProfile.SocialMedia,
      disabled: isLoading,
    },
  ];

  return (
    <section className="p-2 h-full w-full space-y-4">
      <TabUI
        tabs={tabs}
        value={currentTab}
        onChange={(e, v: CenterProfile) => setCurrentTab(v)}
      />

      {isUserInfoLoading ? (
        <div className="flex items-center justify-center size-full gap-1.5">
          <ICONS.Loader className="size-5 animate-spin" />
          <p>در حال دریافت اطلاعات مرکز</p>
        </div>
      ) : (
        renderContent()
      )}
    </section>
  );
};
