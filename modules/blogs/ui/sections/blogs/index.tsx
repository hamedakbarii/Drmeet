"use client";

import { BlogsList } from "./blogsList";
import Sidebar from "./sidebar";

export const BlogsSection = () => {
  return (
    <section className="w-full h-full flex items-start gap-6">
      <Sidebar />
      <BlogsList />
    </section>
  );
};
