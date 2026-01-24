"use client";

import { useEffect, useState } from "react";

import { getPatientGeneralInfos } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { TabUI } from "@/common/ui/tabUI";

import { useEditProfileCtx } from "../../../context/editProfile";
import { PasswordManagement } from "./passwordManagement";
import { GeneralInfoForm } from "./generalInfoForm";

import { ITabChildren } from "@/common/ui/tabUI";
import {
  CenterProfile,
  CenterProfileLabel,
  ICenterProfileLabel,
} from "@/constants/enums";
import { IGetPatientGeneralInfosResponse } from "@/modules/dashboard/services/models/IGetPatientGeneralInfosResponse";

export const EditPatientProfileView = () => {
  const {
    states: { currentTab, isLoading },
    actions: { setCurrentTab, setIsLoading },
  } = useEditProfileCtx();

  const [patientInfo, setPatientInfo] =
    useState<IGetPatientGeneralInfosResponse | null>(null);

  const { onSubmit: loadUserInfo } = useAbortableCall(
    async ({ signal }) => await getPatientGeneralInfos({ signal }),
    (data) => {
      setPatientInfo(data);
    },
    (error) => console.log("ERROR_IN_LOADING_CENTER_INFOS", error),
    setIsLoading
  );

  const renderContent = () => {
    if (!patientInfo) return null;

    switch (currentTab) {
      case CenterProfile.GeneralInfo:
        return (
          <GeneralInfoForm
            patientInfo={{
              firstName: patientInfo.user.personalInfo.firstName,
              lastName: patientInfo.user.personalInfo.lastName,
              nationalCode: patientInfo.user.personalInfo.nationalCode,
              birthDay: patientInfo.user.personalInfo.birthDay,
              email: patientInfo.user.personalInfo.email,
              mobile: patientInfo.user.personalInfo.mobile,
              picture: patientInfo.user.personalInfo.picture,
              userName: patientInfo.user.personalInfo.userName,
              insuranceId: patientInfo.user.personalInfo.insuranceId,
              supplementInsuranceId:
                patientInfo.user.personalInfo.supplementInsuranceId,
            }}
            getUserInfo={loadUserInfo}
          />
        );

      case CenterProfile.Password:
        return <PasswordManagement />;

      default:
        return (
          <div className="w-full h-full flex text-center justify-center">
            گزینه‌ای را انتخاب کنید
          </div>
        );
    }
  };

  useEffect(() => {
    loadUserInfo();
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
  ];

  return (
    <section className="p-2 h-full w-full space-y-4">
      <TabUI
        tabs={tabs}
        value={currentTab}
        onChange={(e, v: CenterProfile) => setCurrentTab(v)}
      />

      {renderContent()}
    </section>
  );
};
