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

import { ButtonUI } from "@/common/ui/buttonUI";

import { AddComment } from "../../../../common/ui/addComment";

import { ICONS } from "@/constants/icons";
import { doctorComments } from "@/constants/fakeData";
import { ShareButtonUI } from "@/common/ui/shareButtonUI";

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

  const [isUserLiked, setIsUserLiked] = useState(isLiked);
  const [isMounted, setIsMounted] = useState(false);
  const [isRespondMode, setIsRespondMode] = useState(false);
  const [isPending, startTransition] = useTransition();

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
        // TODO: Add ReplyComment component
        <></>
        // <AddComment
        //   inputFieldLabel="پاسخ"
        //   cancelLabel="لغو"
        //   handleClose={() => setIsRespondMode(false)}
        //   apiCall={}
        // />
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
          <ShareButtonUI
            title={`اشتراک گذاشتن کامنت ${user.firstName} ${user.lastName}`}
            iconSize={23}
          />
          <button
            type="button"
            disabled={isPending}
            onClick={handleLike}
            className="cursor-pointer disabled:cursor-not-allowed"
          >
            <ICONS.Heart
              className={cn(
                "size-5.5",
                isUserLiked && "fill-rose-500 text-rose-500",
                isPending && "fill-rose-500/50 text-rose-500/25"
              )}
            />
          </button>
        </>
      )}
    </div>
  );
};
