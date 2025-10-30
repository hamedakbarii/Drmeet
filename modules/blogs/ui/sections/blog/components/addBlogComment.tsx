"use client";

import toast from "react-hot-toast";
import { z } from "zod";

import { createBlogComment } from "@/common/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { AddComment } from "@/common/ui/addComment";

import { CreateBlogCommentSchema } from "@/constants/schemas";

interface AddBlogCommentProps {
  blogId: number;
  revalidateFn: () => Promise<void>;
}

export const AddBlogComment = ({
  blogId,
  revalidateFn,
}: AddBlogCommentProps) => {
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

    revalidateFn();

    return true;
  };

  return (
    <AddComment<typeof CreateBlogCommentSchema>
      commentSchema={CreateBlogCommentSchema}
      submitLabel="ثبت نظر"
      apiCall={handleAddBlogComment}
    />
  );
};
