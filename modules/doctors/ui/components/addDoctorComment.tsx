"use client";

import toast from "react-hot-toast";
import { z } from "zod";

import { createDoctorComment } from "../../services";

import { AddComment } from "@/common/ui/addComment";

import { CreateCommentSchema } from "@/constants/schemas";

interface AddDoctorCommentProps {
  doctorId: string;
}

export const AddDoctorComment = ({ doctorId }: AddDoctorCommentProps) => {
  const handleAddDoctorComment = async (
    comment: z.infer<typeof CreateCommentSchema>,
    signal: AbortSignal
  ) => {
    const res = await createDoctorComment(
      {
        ...comment,
        doctorId,
      },
      { signal }
    );

    if (!res) return false;

    const { message } = res;

    toast.success(message);
    // TODO: Revalidate the doctorComments

    return true;
  };

  return <AddComment submitLabel="ثبت نظر" apiCall={handleAddDoctorComment} />;
};
