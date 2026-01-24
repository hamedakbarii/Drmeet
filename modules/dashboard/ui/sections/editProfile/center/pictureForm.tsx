"use client";

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import {
  editCenterPicture,
  getCenterPictures,
} from "@/modules/dashboard/services";
import { AccessControl } from "@/lib/accessControl";

import { SubmitButtons } from "@/common/ui/submitButtons";
import { getUserDetail } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useConfirm } from "@/common/ui/confirmUI";

import { useEditProfileCtx } from "../../../context/editProfile";
import { AddCenterPicture } from "../../../components/addCenterPicture";
import {
  PictureItem,
  PictureItemSkeleton,
} from "../../../components/pictureItem";

import { User } from "@/constants/enums";
import { IGetCenterPicturesResponse } from "@/modules/dashboard/services/models/IGetCenterPicturesResponse";

type ICenterPicture = Omit<
  IGetCenterPicturesResponse["user"]["picture"][number],
  "pictureId"
> & {
  id: number;
  pictureExtension: string;
};

export const PictureForm = () => {
  const router = useRouter();
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditProfileCtx();
  const confirm = useConfirm();

  const staleData = useRef<IGetCenterPicturesResponse["user"] | null>(null);
  const [centerPictures, setCenterPictures] = useState<ICenterPicture[]>([]);
  const [profilePicture, setProfilePicture] = useState<string | null>(null);

  const { isPending: isLoadingPictures, onSubmit: loadCenterPictures } =
    useAbortableCall(
      async ({ signal }) => {
        const { hasAccess, message } = AccessControl(
          [User.Center],
          userInfo?.userRoles
        );
        if (!hasAccess) {
          console.error(message);
          return null;
        }

        if (!workPlace || !workPlace.centerId) return null;

        const { centerId } = workPlace;
        const data = await getCenterPictures({ centerId }, { signal });

        if (!data) return null;

        const { user } = data;
        return user;
      },
      (user) => {
        if (!user) return null;

        const centerPictures = user.picture.map((p, index) => ({
          ...p,
          id: index,
          pictureExtension: p.picture.substring(p.picture.lastIndexOf(".")),
        }));

        setProfilePicture(user.mainPicture);
        setCenterPictures(centerPictures);
        staleData.current = user;
      },
      (error) => console.log("ERROR_IN_LOADING_CENTER_PICTURES", error),
      (isPending) => setIsLoading(isPending)
    );

  const { onSubmit } = useAbortableCall<string | null>(
    async ({ signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!workPlace || !workPlace.centerId) return null;

      const { centerId } = workPlace;

      const mainPictureExtension = profilePicture
        ? profilePicture.substring(profilePicture.lastIndexOf("."))
        : centerPictures[0].picture.substring(
            centerPictures[0].picture.lastIndexOf(".")
          );

      const hasProfileChanged =
        profilePicture !== staleData.current?.mainPicture;

      const res = await editCenterPicture(
        {
          centerId,
          mainPicture: hasProfileChanged
            ? profilePicture ?? centerPictures[0].picture
            : undefined,
          mainPictureExtension: hasProfileChanged
            ? mainPictureExtension
            : undefined,
          picture: centerPictures.map((c) => ({
            picture: c.picture,
            pictureExtension: c.pictureExtension,
            pictureType: c.pictureType,
          })),
        },
        {
          signal,
        }
      );
      if (!res) return;

      return res.message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      const res = await getUserDetail({});
      if (!res || !res.data) return;

      dispatchUserInfo(res.data);
    },
    (error) => console.log(error),
    (isPending) => setIsLoading(isPending)
  );

  const onAdd = ({
    pictureType,
    picture,
    extension,
  }: {
    pictureType: string;
    picture: string;
    extension: string;
  }) => {
    const newCenterPictures: ICenterPicture[] =
      centerPictures.length > 0
        ? [
            ...centerPictures,
            {
              id: centerPictures[centerPictures.length - 1].id + 1,
              pictureType,
              picture,
              pictureExtension: extension,
            },
          ]
        : [
            {
              id: 1,
              pictureType,
              picture,
              pictureExtension: extension,
            },
          ];

    setCenterPictures(newCenterPictures);
  };

  const onEdit = ({ id, pictureType }: { id: number; pictureType: string }) => {
    const index = centerPictures.findIndex((p) => p.id === id);
    if (index === -1) return;

    const newPicture = {
      ...centerPictures[index],
      pictureType,
    };

    const newList = centerPictures.toSpliced(index, 1, newPicture);

    setCenterPictures(newList);
  };

  const onSetAsProfile = (picture: string | null) => {
    setProfilePicture(picture);
  };

  const onDelete = async (id: number) => {
    await confirm({
      description: "آیا از حذف این عکس مطمئنید؟",
    }).then(() => {
      const newList = centerPictures.filter((p) => p.id !== id);

      setCenterPictures(newList);
    });
  };

  useEffect(() => {
    loadCenterPictures();
  }, [userInfo]);

  if (!userInfo?.userRoles.includes(User.Center)) return;

  console.log(centerPictures);

  return (
    <div className="p-2 h-full relative">
      <div className="flex flex-wrap items-start gap-10 h-11/12 overflow-y-auto lg:overflow-visible">
        <AddCenterPicture onAdd={onAdd} disabled={isLoading} />

        {isLoadingPictures
          ? Array.from({ length: 4 }).map((_, index) => (
              <PictureItemSkeleton key={index} />
            ))
          : centerPictures.map((p) => (
              <PictureItem
                key={p.id}
                item={p}
                disabled={isLoading}
                profilePicture={profilePicture}
                onDelete={onDelete}
                onEdit={onEdit}
                onSetAsProfile={onSetAsProfile}
              />
            ))}
      </div>

      <div className="absolute bottom-5 right-1/2 translate-1/2 flex justify-center items-center gap-2">
        <SubmitButtons
          loading={isLoading}
          disabled={isLoading}
          onSubmit={onSubmit}
          onCancel={router.back}
          cancelLabel="برگشت"
        />
      </div>
    </div>
  );
};
