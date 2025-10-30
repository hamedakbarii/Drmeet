"use client";

import toast from "react-hot-toast";
import { z } from "zod";

import { createCenterComment } from "../../../services/index";

import { AddComment } from "@/common/ui/addComment";

import { CreateCommentSchema } from "@/constants/schemas";

interface AddCenterCommentProps {
  centerId: number;
}

export const AddCenterComment = ({ centerId }: AddCenterCommentProps) => {
  const handleAddCenterComment = async (
    comment: z.infer<typeof CreateCommentSchema>,
    signal: AbortSignal
  ) => {
    const res = await createCenterComment(
      {
        ...comment,
        centerId,
      },
      { signal }
    );

    if (!res) return false;

    const { message } = res;

    toast.success(message);
    // TODO: Revalidate the doctorComments

    return true;
  };

  return (
    <AddComment<typeof CreateCommentSchema>
      commentSchema={CreateCommentSchema}
      submitLabel="ثبت نظر"
      apiCall={handleAddCenterComment}
    />
  );
};
