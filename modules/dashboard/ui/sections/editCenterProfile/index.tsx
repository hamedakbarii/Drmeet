"use client";

import { useEffect, useState } from "react";
import { Tab, Tabs } from "@mui/material";

import { getCenterGeneralInfos } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useEditCenterProfileCtx } from "../../context/editCenterProfile";
import { GeneralInfoForm } from "./generalInfoForm";
import { PictureForm } from "./pictureForm";
import { LocationForm } from "./locationForm";

import {
  CenterProfile,
  CenterProfileLabel,
  ICenterProfileLabel,
} from "@/constants/enums/centerProfile";
import { IGetCenterGeneralInfosResponse } from "@/modules/dashboard/services/models/IGetCenterGeneralInfosResponse";
import { ITabChildren, TabUI } from "@/common/ui/tabUI";

export const EditCenterProfileSection = () => {
  const {
    states: { tab, isLoading },
    actions: { setTab, setIsLoading },
  } = useEditCenterProfileCtx();

  const [centerInfo, setCenterInfo] =
    useState<IGetCenterGeneralInfosResponse | null>(null);

  const { onSubmit: loadUserInfos } = useAbortableCall(
    async ({ signal }) => await getCenterGeneralInfos({ signal }),
    (data) => {
      setCenterInfo(data);
    },
    (error) => console.log("ERROR_IN_LOADING_CENTER_INFOS", error),
    setIsLoading
  );

  const renderContent = () => {
    if (!centerInfo) return null;

    switch (tab) {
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
            }}
            getUserInfo={loadUserInfos}
          />
        );

      case CenterProfile.Picture:
        return <PictureForm />;

      case CenterProfile.Location:
        return (
          <LocationForm
            coordination={{
              lat: centerInfo.user.location.latitude,
              lng: centerInfo.user.location.longitude,
            }}
            cityId={centerInfo.user.cityId}
            region={centerInfo.user.region}
            getUserInfo={loadUserInfos}
          />
        );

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
      label: CenterProfileLabel[CenterProfile.Picture],
      value: CenterProfile.Picture,
      disabled: isLoading,
    },
    {
      label: CenterProfileLabel[CenterProfile.Location],
      value: CenterProfile.Location,
      disabled: isLoading,
    },
    {
      label: CenterProfileLabel[CenterProfile.Licences],
      value: CenterProfile.Licences,
      disabled: isLoading,
    },
  ];

  return (
    <section className="p-2 h-full w-full space-y-4">
      <TabUI
        tabs={tabs}
        value={tab}
        onChange={(e, v: CenterProfile) => setTab(v)}
      />

      {renderContent()}
    </section>
  );
};
