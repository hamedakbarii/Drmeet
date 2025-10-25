"use client";

import { useEffect, useState } from "react";
import { Tab, Tabs } from "@mui/material";

import { getCenterGeneralInfos } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useEditCenterProfileCtx } from "../../context/editCenterProfile";
import { GeneralInfoForm } from "./generalInfoForm";
import { PictureForm } from "./pictureForm";
import { LocationForm } from "./locationForm";

import { CenterProfile } from "@/constants/enums/centerProfile";
import { IGetCenterGeneralInfosResponse } from "@/modules/dashboard/services/models/IGetCenterGeneralInfosResponse";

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

  return (
    <section className="p-2 h-full w-full space-y-4">
      <Tabs
        value={tab}
        onChange={(e, v: CenterProfile) => setTab(v)}
        sx={{
          "& .MuiTabs-indicator": {
            display: "flex",
            justifyContent: "center",
            backgroundColor: "transparent",
          },
          "& .MuiTabs-indicatorSpan": {
            maxWidth: 40,
            width: "100%",
            backgroundColor: "#635ee7",
          },
        }}
        TabIndicatorProps={{
          children: <span className="MuiTabs-indicatorSpan" />,
        }}
        textColor="secondary"
        variant="scrollable"
        scrollButtons="auto"
      >
        <Tab
          disabled={isLoading}
          label="اطلاعات پایه"
          value={CenterProfile.GeneralInfo}
        />
        <Tab disabled={isLoading} label="تصویر" value={CenterProfile.Picture} />
        <Tab disabled={isLoading} label="آدرس" value={CenterProfile.Location} />
        <Tab
          disabled={isLoading}
          label="لایسنس"
          value={CenterProfile.Licences}
        />
      </Tabs>

      {renderContent()}
    </section>
  );
};
