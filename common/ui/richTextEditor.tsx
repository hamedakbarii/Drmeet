"use client";

import { useRef, useState } from "react";
import { Editor } from "@tinymce/tinymce-react";

import { ICONS } from "@/constants/icons";

import "../../app/globals.css";

interface RichTextEditorProps {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}

export default function RichTextEditor({
  value,
  onChange,
  disabled,
}: RichTextEditorProps) {
  const [isLoading, setIsLoading] = useState(true);
  const editorRef = useRef(null);

  // TODO: Modify the fonts
  return (
    <div className="relative w-full h-full">
      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-50">
          <ICONS.Loader className="size-5 animate-spin text-gray-500" />
          <p className="text-sm">در حال آماده‌سازی ویرایشگر...</p>
        </div>
      )}
      <Editor
        disabled={disabled}
        scriptLoading={{
          async: true,
        }}
        apiKey={process.env.NEXT_PUBLIC_TINY_MCE_API_KEY}
        onInit={(_evt, editor) => {
          setIsLoading(false);
          return (editorRef.current = editor);
        }}
        value={value}
        init={{
          height: "100%",
          width: "100%",
          language: "fa",
          promotion: false,
          onboarding: false,
          help_tabs: ["shortcuts", "keyboardnav"],
          plugins:
            "anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount help",
          toolbar:
            "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat",
        }}
        onEditorChange={(v) => onChange(v)}
      />
    </div>
  );
}
