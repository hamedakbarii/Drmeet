"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  createBlogCategory,
  deleteBlogCategory,
  getBlogCategories,
} from "../../../services";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { useConfirm } from "@/common/ui/confirmUI";
import { ICONS } from "@/constants/icons";

interface AddCategoryProps {
  onClose: () => void;
}

type CategoryItem = { id: number; name: string };

export const AddCategory = ({ onClose }: AddCategoryProps) => {
  const confirm = useConfirm();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [categories, setCategories] = useState<CategoryItem[]>([]);

  const loadCategories = async () => {
    try {
      setListLoading(true);
      const data = await getBlogCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log("ERROR_IN_LOADING_BLOG_CATEGORIES", error);
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleSubmit = async () => {
    const trimmed = name.trim();
    if (!trimmed) {
      toast.error("خطا در ثبت");
      return;
    }

    try {
      setLoading(true);
      const res = await createBlogCategory(trimmed);
      if (!res) return;
      toast.success(res.message || "");
      setName("");
      await loadCategories();
    } catch (error) {
      console.log("ERROR_IN_CREATING_BLOG_CATEGORY", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (item: CategoryItem) => {
    await confirm({
      description: `آیا از حذف دسته بندی ${item.name} اطمینان دارید؟ `,
    }).then(async () => {
      try {
        setDeletingId(item.id);
        const res = await deleteBlogCategory(item.id);
        if (!res) return;
        toast.success(res.message);
        await loadCategories();
      } catch (error) {
        console.log("ERROR_IN_DELETING_BLOG_CATEGORY", error);
      } finally {
        setDeletingId(null);
      }
    });
  };

  return (
    <DialogUI
      title="افزودن دسته بندی مقالات"
      open
      onClose={onClose}
      maxWidth="sm"
    >
      <div className="pt-4 space-y-4">
        <div className="space-y-3">
          <TextFieldUI
            fullWidth
            label="دسته بندی"
            value={name}
            onChange={(value) => setName(value)}
            disabled={loading}
          />
          <div className="flex justify-end">
            <SubmitButtons
              loading={loading}
              disabled={loading}
              onSubmit={handleSubmit}
              onCancel={onClose}
            />
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-gray-700">
              لیست دسته بندی ها
            </p>
          </div>

          {listLoading ? (
            <p className="text-sm text-gray-500 py-3 text-center">
              درحال بارگزاری
            </p>
          ) : categories.length === 0 ? (
            <p className="text-sm text-gray-500 py-3 text-center">
              لیست دسته بندی ها خالی میباشد
            </p>
          ) : (
            <div className="max-h-64 overflow-y-auto space-y-2">
              {categories.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-3 py-2"
                >
                  <span className="text-sm text-gray-700">{item.name}</span>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    disabled={deletingId === item.id}
                    className="p-1.5 rounded-md text-rose-600 hover:bg-rose-50 disabled:opacity-60"
                    title="حذف"
                  >
                    <ICONS.Remove className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DialogUI>
  );
};
