import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import {
  editCenterPicture,
  getCenterPictures,
} from "@/modules/dashboard/services";

import { getUserDetail } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useConfirm } from "@/common/ui/confirmUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useEditCenterProfileCtx } from "../../context/editCenterProfile";
import { AddCenterPicture } from "../../components/addCenterPicture";
import { PictureItem, PictureItemSkeleton } from "../../components/pictureItem";

import { User } from "@/constants/enums/user";
import { IGetCenterPicturesResponse } from "@/modules/dashboard/services/models/IGetCenterPicturesResponse";

type ICenterPicture = IGetCenterPicturesResponse["user"]["picture"][number] & {
  id: number;
};

export const PictureForm = () => {
  const router = useRouter();
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditCenterProfileCtx();
  const confirm = useConfirm();

  const [centerPictures, setCenterPictures] = useState<ICenterPicture[]>([]);
  const [profilePicture, setProfilePicture] = useState<string | null>(null);

  const onAdd = ({
    pictureType,
    picture,
  }: {
    pictureType: string;
    picture: string;
  }) => {
    const newCenterPictures =
      centerPictures.length > 0
        ? [
            ...centerPictures,
            {
              id: centerPictures[centerPictures.length - 1].id + 1,
              pictureType,
              picture,
            },
          ]
        : [{ id: 1, pictureType, picture }];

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

  const { isPending: isLoadingPictures, onSubmit: loadCenterPictures } =
    useAbortableCall(
      async ({ signal }) => {
        if (
          !workPlace ||
          !workPlace.centerId ||
          !userInfo ||
          !userInfo.userRoles.includes(User.Center)
        ) {
          console.error(
            "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
          );
          return;
        }

        const { centerId } = workPlace;
        const data = await getCenterPictures({ centerId }, { signal });
        if (!data) return;

        const { user } = data;
        return user;
      },
      (user) => {
        setProfilePicture(user.mainPicture);
        setCenterPictures(
          user.picture.map((p, index) => ({ ...p, id: index }))
        );
      },
      (error) => console.log("ERROR_IN_LOADING_CENTER_PICTURES", error),
      (isPending) => setIsLoading(isPending)
    );

  const { onSubmit } = useAbortableCall(
    async ({ signal }) => {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      const { centerId } = workPlace;
      const res = await editCenterPicture(
        {
          centerId,
          mainPicture: profilePicture ?? centerPictures[0].picture,
          picture: centerPictures.map((c) => ({
            picture: c.picture,
            pictureType: c.pictureType,
          })),
        },
        {
          signal,
        }
      );
      if (!res) return;

      const { message } = res;

      return message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      const res = await getUserDetail();
      if (!res || !res.data) return;

      dispatchUserInfo(res.data);
    },
    (error) => console.log(error),
    (isPending) => setIsLoading(isPending)
  );

  useEffect(() => {
    loadCenterPictures();
  }, [userInfo]);

  if (!userInfo?.userRoles.includes(User.Center)) return;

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
        <ButtonUI
          loading={isLoading}
          type="submit"
          color="secondary"
          className="!text-base !px-7 !py-1"
          onClick={() => onSubmit()}
        >
          ثبت
        </ButtonUI>
        <ButtonUI
          disabled={isLoading}
          color="error"
          onClick={() => router.back()}
          className="!text-base !px-5 !py-1"
        >
          برگشت
        </ButtonUI>
      </div>
    </div>
  );
};
