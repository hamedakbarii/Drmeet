"use client";

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import {
  addCenterPicture,
  deleteCenterPicture,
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
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { ICONS } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { DialogUI } from "@/common/ui/dialogUI";
import { AddPictureModal } from "./components/addPictureModal";

type ICenterPicture = Omit<
  IGetCenterPicturesResponse["user"]["picture"][number],
  "pictureId"
> & {
  id: number;
  pictureExtension: string;
};

export const PictureForm = () => {
  const {
    userInfo,
    //  dispatchUserInfo
  } = useAppLocalStorageStore((s) => s);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditProfileCtx();
  const confirm = useConfirm();

  const staleData = useRef<IGetCenterPicturesResponse["user"] | null>(null);
  const [centerPictures, setCenterPictures] = useState<ICenterPicture[]>([]);
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [isShowAddPictureModal, setIsShowAddPictureModal] = useState(false);

  const { isPending: isLoadingPictures, onSubmit: loadCenterPictures } =
    useAbortableCall(
      async ({ signal }) => {
        const { hasAccess, message } = AccessControl(
          [User.Center],
          userInfo?.userRoles,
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

        const centerPictures = user.picture.map((p) => ({
          id: p.pictureId,
          picture: p.picture,
          pictureExtension: p.picture.substring(p.picture.lastIndexOf(".")),
          pictureType: p.pictureType,
        }));

        setProfilePicture(user.mainPicture);
        setCenterPictures(centerPictures);
        staleData.current = user;
      },
      (error) => console.log("ERROR_IN_LOADING_CENTER_PICTURES", error),
      (isPending) => setIsLoading(isPending),
    );

  // const { onSubmit } = useAbortableCall<string | null>(
  //   async ({ signal }) => {
  //     const { hasAccess, message } = AccessControl(
  //       [User.Center],
  //       userInfo?.userRoles
  //     );
  //     if (!hasAccess) {
  //       console.error(message);
  //       return null;
  //     }

  //     if (!workPlace || !workPlace.centerId) return null;

  //     const { centerId } = workPlace;

  //     const mainPictureExtension = profilePicture
  //       ? profilePicture.substring(profilePicture.lastIndexOf("."))
  //       : centerPictures[0].picture.substring(
  //           centerPictures[0].picture.lastIndexOf(".")
  //         );

  //     const hasProfileChanged =
  //       profilePicture !== staleData.current?.mainPicture;

  //     const res = await editCenterPicture(
  //       {
  //         centerId,
  //         mainPicture: hasProfileChanged
  //           ? profilePicture ?? centerPictures[0].picture
  //           : undefined,
  //         mainPictureExtension: hasProfileChanged
  //           ? mainPictureExtension
  //           : undefined,
  //         picture: centerPictures.map((c) => ({
  //           picture: c.picture,
  //           pictureExtension: c.pictureExtension,
  //           pictureType: c.pictureType,
  //         })),
  //       },
  //       {
  //         signal,
  //       }
  //     );
  //     if (!res) return;

  //     return res.message;
  //   },
  //   async (message) => {
  //     if (typeof message === "string") toast.success(message);

  //     const data = await getUserDetail({});
  //     if (!data) return;

  //     dispatchUserInfo(data);
  //   },
  //   (error) => console.log(error),
  //   (isPending) => setIsLoading(isPending)
  // );

  const { onSubmit: onAdd } = useAbortableCall(
    async (
      values: {
        pictureType: number;
        picture: string;
        extension: string;
      },
      { signal },
    ) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!workPlace || !workPlace.centerId) return null;

      const { centerId } = workPlace;

      const res = await addCenterPicture(
        {
          centerId,
          picture: values.picture,
          pictureExtension: values.extension,
          pictureType: values.pictureType,
        },
        { signal },
      );
      if (!res) return null;

      return res.message;
    },
    (message) => {
      if (!message) return;

      toast.success(message);
      loadCenterPictures();
    },
    (error) => console.log("ERROR_IN_ADDING_CENTER_PICTURE", error),
    setIsLoading,
  );

  const { onSubmit: onDelete } = useAbortableCall(
    async (id: number, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!workPlace || !workPlace.centerId) return null;

      const { centerId } = workPlace;

      const res = await deleteCenterPicture(
        {
          centerId,
          pictureId: id,
        },
        { signal },
      );
      if (!res) return null;

      return res.message;
    },
    (message) => {
      if (!message) return;

      toast.success(message);
      loadCenterPictures();
    },
    (error) => console.log("ERROR_IN_DELETING_CENTER_PICTURE", error),
    setIsLoading,
  );

  const onEdit = ({ id, pictureType }: { id: number; pictureType: number }) => {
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

  const handleDelete = async (id: number) => {
    await confirm({
      description: "آیا از حذف این عکس مطمئنید؟",
    }).then(() => {
      onDelete(id);
      // const newList = centerPictures.filter((p) => p.id !== id);

      // setCenterPictures(newList);
    });
  };

  useEffect(() => {
    loadCenterPictures();
  }, [userInfo]);

  console.log(centerPictures);

  return (
    <div className="p-2 h-full relative">
      <ButtonUI
        className="!min-w-fit !p-1.5 !bg-transparent disabled:!bg-gray-300/50 opacity-60 hover:opacity-100 !border !border-gray-300 !shadow-sm !mb-4"
        onClick={() => {
          setIsShowAddPictureModal(true);
        }}
      >
        <TooltipUI title={"افزودن تصویر"} placement="bottom">
          <ICONS.Add className={cn("size-5", !isLoading && "text-green-600")} />
        </TooltipUI>
      </ButtonUI>
      <div className="flex flex-wrap items-start gap-10 h-11/12 overflow-y-auto lg:overflow-visible">
        {/* <AddCenterPicture onAdd={onAdd} disabled={isLoading} /> */}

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
                onDelete={handleDelete}
                onEdit={onEdit}
                onSetAsProfile={onSetAsProfile}
              />
            ))}
      </div>

      {isShowAddPictureModal && (
        <DialogUI
          open={isShowAddPictureModal}
          onClose={() => {
            setIsShowAddPictureModal(false);
          }}
          title="افزودن تصویر"
          maxWidth="md"
        >
          <AddPictureModal onClose={() => setIsShowAddPictureModal(false)} />
        </DialogUI>
      )}
    </div>
  );
};
