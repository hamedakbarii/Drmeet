"use client";

import { useState, useTransition, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import toast from "react-hot-toast";

import { cn } from "@/lib/cn";

import { ButtonUI } from "@/components/ui/buttonUI";

import { fakeApiCall } from "@/modules/doctors/service/fakeApiCallAction";

import { AddComment } from "./addComment";

import { ICONS } from "@/constants/icons";
import { doctorComments } from "@/constants/fakeData";

interface CommentActionProps {
  commentId: number;
  isLiked: boolean;
  user: (typeof doctorComments)[number]["user"];
}

export const CommentAction = ({
  commentId,
  isLiked,
  user,
}: CommentActionProps) => {
  //   const [state, updateState] = useOptimistic(
  //     isLiked,
  //     (_, action: boolean) => action
  //   );
  const [openShare, setOpenShare] = useState(false);
  const [coppied, setCoppied] = useState(false);
  const [isUserLiked, setIsUserLiked] = useState(isLiked);
  const [isMounted, setIsMounted] = useState(false);
  const [isRespondMode, setIsRespondMode] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleCopy = () => {
    setCoppied(true);
    navigator.clipboard.writeText(window.location.href);
    setTimeout(() => {
      setCoppied(false);
    }, 700);
  };

  const handleLike = () => {
    try {
      // TODO: Make API call
      startTransition(async () => {
        const likeComment = new Promise((resolve) => {
          setTimeout(() => {
            setIsUserLiked((prev) => !prev);
            toast.success("عملیات با موفقیت انجام شد!");
            return resolve("Liked");
          }, 1000);
        });

        await likeComment;
      });
    } catch (error) {
      console.log("ERROR_IN_LIKE_COMMENT", error);
    }
  };

  useEffect(() => {
    if (isMounted) return;
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="flex items-center justify-end gap-10 w-full">
      {/* Add functionality to like button */}
      {isRespondMode ? (
        <AddComment
          inputFieldLabel="پاسخ"
          cancelLabel="لغو"
          handleClose={() => setIsRespondMode(false)}
          apiCall={fakeApiCall}
        />
      ) : (
        <>
          <button
            type="button"
            disabled={isPending}
            onClick={() => setIsRespondMode(true)}
            className="cursor-pointer text-slate-700 disabled:text-slate-700/50 disabled:cursor-not-allowed"
          >
            <ICONS.Forward className="size-5.5" />
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={() => setOpenShare(true)}
            className="cursor-pointer text-slate-700 disabled:text-slate-700/50 disabled:cursor-not-allowed"
          >
            <ICONS.Share className="size-5.5" />
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={handleLike}
            className="cursor-pointer text-rose-500 disabled:text-rose-500/50 disabled:cursor-not-allowed"
          >
            <ICONS.Heart
              className={cn(
                "size-5.5",
                isUserLiked &&
                  (isPending ? "fill-rose-500/50" : "fill-rose-500")
              )}
            />
          </button>
        </>
      )}

      <Dialog
        open={openShare}
        onClose={() => setOpenShare(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle className="flex justify-between items-center w-full !py-1 border-b border-b-gray-200">
          <p className="text-base">{`اشتراک گذاشتن کامنت ${user.firstName} ${user.lastName}`}</p>
          <DialogActions className="w-fit !p-0">
            <ButtonUI
              onClick={() => setOpenShare(false)}
              className="!shadow-none !bg-transparent hover:!bg-gray-200 ! !min-w-fit !rounded-full !p-2 !m-0"
            >
              <ICONS.Close className="text-rose-600" />
            </ButtonUI>
          </DialogActions>
        </DialogTitle>
        <DialogContent className="!py-2">
          <div className="relative border border-gray-200 rounded-lg">
            <input
              disabled
              defaultValue={window.location.href}
              className="w-full pl-12 px-2 py-2"
            />
            <ButtonUI
              onClick={handleCopy}
              className="!absolute left-5 top-1/2 -translate-1/2 !shadow-none !bg-transparent !min-w-fit !text-slate-700 !rounded-full !p-2 !m-0"
            >
              {coppied ? (
                <ICONS.CopyCheck className="size-5 cursor-pointer" />
              ) : (
                <ICONS.Copy className="size-5 cursor-pointer" />
              )}
            </ButtonUI>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
