"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { createBlogCategory } from "../../../services";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { SubmitButtons } from "@/common/ui/submitButtons";

interface AddCategoryProps {
  onClose: () => void;
}

export const AddCategory = ({ onClose }: AddCategoryProps) => {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const trimmed = name.trim();
    if (!trimmed) {
      toast.error("نام دسته‌بندی الزامیست");
      return;
    }

    try {
      setLoading(true);
      const res = await createBlogCategory(trimmed);
      if (!res) return;
      toast.success(res.message || "دسته‌بندی با موفقیت ثبت شد");
      onClose();
    } catch (error) {
      console.log("ERROR_IN_CREATING_BLOG_CATEGORY", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DialogUI title="افزودن دسته‌بندی مقاله" open onClose={onClose} maxWidth="xs">
      <div className="pt-4 space-y-4">
        <TextFieldUI
          fullWidth
          label="نام دسته‌بندی"
          value={name}
          onChange={(value) => setName(value)}
          disabled={loading}
          required
        />
        <SubmitButtons
          loading={loading}
          disabled={loading}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      </div>
    </DialogUI>
  );
};
