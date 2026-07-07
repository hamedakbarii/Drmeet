"use client";
import { useEffect, useState } from "react";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { ITabChildren, TabUI } from "@/common/ui/tabUI";
import { useEditProfileCtx } from "../../../context/editProfile";
import { AdminGeneralInfoForm } from "./generalInfoForm";
import { AdminPictureForm } from "./pictureForm";
import { AdminPasswordManagement } from "./passwordManagement";
import {
  AdminProfile,
  AdminProfileLabel,
  CenterProfile,
  IAdminProfileLabel,
} from "@/constants/enums";
import { ICONS } from "@/constants/icons";
import AdminSocialMedial from "./adminSocialMedia/adminSocialMedia";

export const EditAdminProfileView = () => {
  const {
    states: { currentTab, isLoading },
    actions: { setCurrentTab, setIsLoading },
  } = useEditProfileCtx();

  // ✅ حالت ساده - فقط تب‌ها بدون داده
  const [adminInfo, setAdminInfo] = useState<{
    firstName: string;
    lastName: string;
    email: string | null;
    phoneNumber: string | null;
    bio: string | null;
    mainPicture: string | null;
    id: number;
  } | null>(null);

  const { isPending: isUserInfoLoading, onSubmit: loadUserInfos } =
    useAbortableCall(
      async ({ signal }) => {
        // ✅ بدون سرویس - فقط داده‌های mock
        return {
          firstName: "ادمین",
          lastName: "سیستم",
          email: "admin@example.com",
          phoneNumber: "09123456789",
          bio: null,
          mainPicture: null,
          id: 1,
        };
      },
      (data) => {
        setAdminInfo(data);
      },
      (error) => console.log("ERROR_IN_LOADING_ADMIN_INFOS", error),
      setIsLoading,
    );

  const renderContent = () => {
    if (!adminInfo) return null;

    switch (currentTab) {
      case CenterProfile.GeneralInfo:
        return (
          <AdminGeneralInfoForm
            adminInfo={{
              firstName: adminInfo.firstName,
              lastName: adminInfo.lastName,
              email: adminInfo.email,
              phoneNumber: adminInfo.phoneNumber,
              bio: adminInfo.bio,
              mainPicture: adminInfo.mainPicture,
            }}
            getUserInfo={loadUserInfos}
          />
        );

      case CenterProfile.Password:
        return <AdminPasswordManagement />;

      case CenterProfile.Picture:
        return (
          <AdminPictureForm userId={adminInfo.id} getUserInfo={loadUserInfos} />
        );
      case CenterProfile.SocialMedia:
        return <AdminSocialMedial />;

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

  const tabs: ITabChildren<IAdminProfileLabel, CenterProfile>[] = [
    {
      label: AdminProfileLabel[AdminProfile.GeneralInfo],
      value: CenterProfile.GeneralInfo,
      disabled: isLoading,
    },
    {
      label: AdminProfileLabel[AdminProfile.Password],
      value: CenterProfile.Password,
      disabled: isLoading,
    },
    {
      label: AdminProfileLabel[AdminProfile.Picture],
      value: CenterProfile.Picture,
      disabled: isLoading,
    },
    {
      label: AdminProfileLabel[AdminProfile.socialMedia],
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
          <p>در حال دریافت اطلاعات ادمین</p>
        </div>
      ) : (
        renderContent()
      )}
    </section>
  );
};
