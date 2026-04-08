"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useEditProfileCtx } from "../../../context/editProfile";
import { AddCenterPicture } from "../../../components/addCenterPicture";
import {
  PictureItem,
  PictureItemSkeleton,
} from "../../../components/pictureItem";

interface AdminPictureFormProps {
  userId: number;
  getUserInfo: () => void;
}

type IAdminPicture = {
  id: number;
  picture: string;
  pictureExtension: string;
  pictureType: number;
};

export const AdminPictureForm = ({ userId, getUserInfo }: AdminPictureFormProps) => {
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditProfileCtx();

  // ✅ داده‌های mock محلی
  const [adminPictures, setAdminPictures] = useState<IAdminPicture[]>([]);
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [isLoadingPictures, setIsLoadingPictures] = useState(true);

  // ✅ ساده شده - بدون سرویس
  useEffect(() => {
    // TODO: دریافت تصاویر از سرویس
    setIsLoadingPictures(false);
  }, [userId]);

  const { onSubmit: onAdd } = useAbortableCall(
    async (
      values: {
        pictureType: number;
        picture: string;
        extension: string;
      },
      { signal }
    ) => {
      // TODO: اضافه کردن سرویس افزودن تصویر
      console.log("Adding picture:", values);
      
      toast.success("تصویر با موفقیت اضافه شد");
      return "تصویر با موفقیت اضافه شد";
    },
    (message) => {
      if (!message) return;
      toast.success(message);
    },
    (error) => console.log("ERROR_IN_ADDING_ADMIN_PICTURE", error),
    setIsLoading
  );

  const { onSubmit: onDelete } = useAbortableCall(
    async (id: number, { signal }) => {
      // TODO: اضافه کردن سرویس حذف تصویر
      console.log("Deleting picture:", id);
      
      toast.success("تصویر با موفقیت حذف شد");
      return "تصویر با موفقیت حذف شد";
    },
    (message) => {
      if (!message) return;
      toast.success(message);
    },
    (error) => console.log("ERROR_IN_DELETING_ADMIN_PICTURE", error),
    setIsLoading
  );

  const onEdit = ({ id, pictureType }: { id: number; pictureType: number }) => {
    const index = adminPictures.findIndex((p) => p.id === id);
    if (index === -1) return;

    const newPicture = {
      ...adminPictures[index],
      pictureType,
    };

    const newList = adminPictures.toSpliced(index, 1, newPicture);
    setAdminPictures(newList);
  };

  const onSetAsProfile = (picture: string | null) => {
    setProfilePicture(picture);
  };

  const handleDelete = (id: number) => {
    onDelete(id);
  };

  return (
    <div className="p-2 h-full relative">
      <div className="flex flex-wrap items-start gap-10 h-11/12 overflow-y-auto lg:overflow-visible">
        <AddCenterPicture onAdd={onAdd} disabled={isLoading} />

        {isLoadingPictures
          ? Array.from({ length: 4 }).map((_, index) => (
              <PictureItemSkeleton key={index} />
            ))
          : adminPictures.map((p) => (
              <PictureItem
                key={p.id}
                item={p}
                disabled={isLoading}
                profilePicture={profilePicture}
                onDelete={handleDelete}
                onEdit={onEdit}
                onSetAsProfile={onSetAsProfile}
              />
            ))}
      </div>
    </div>
  );
};