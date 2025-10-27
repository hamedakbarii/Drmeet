"use client";

import toast from "react-hot-toast";
import { z } from "zod";

import { createBlogComment } from "@/common/services";

import { AddComment } from "@/common/ui/addComment";

import { CreateBlogCommentSchema } from "@/constants/schemas";

interface AddBlogCommentProps {
  blogId: number;
}

export const AddBlogComment = ({ blogId }: AddBlogCommentProps) => {
  const handleAddBlogComment = async (
    comment: z.infer<typeof CreateBlogCommentSchema>,
    signal: AbortSignal
  ) => {
    const res = await createBlogComment(
      {
        ...comment,
        blogId,
      },
      { signal }
    );

    if (!res) return false;

    const { message } = res;

    toast.success(message);
    // TODO: Revalidate the doctorComments

    return true;
  };

  return <AddComment submitLabel="ثبت نظر" apiCall={handleAddBlogComment} />;
};
