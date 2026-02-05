"use client"

import { TextFieldUI } from "@/common/ui/textFieldUI";

import { BlogsList } from "./blogsList";

export const BlogsSection = () => {
  return (
    <section className="space-y-3 px-6 lg:px-12 py-3 h-full">
      <div className="w-full md:max-w-xs">
        <TextFieldUI label="عنوان" debounced queryKey="title" />
      </div>

      <BlogsList />
    </section>
  );
};
