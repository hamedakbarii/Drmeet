"use client";

import { useRef, useState } from "react";
import { Editor } from "@tinymce/tinymce-react";

import { ICONS } from "@/constants/icons";

interface RichTextEditorProps {
  value: string;
  onChange: (v: string) => void;
}

export default function RichTextEditor({
  value,
  onChange,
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
          // inline_styles: true,
          plugins: [
            "preview",
            "importcss",
            "searchreplace",
            "autolink",
            "autosave",
            "save",
            "directionality",
            "code",
            "visualblocks",
            "visualchars",
            "fullscreen",
            "image",
            "link",
            "media",
            "codesample",
            "table",
            "charmap",
            "pagebreak",
            "nonbreaking",
            "anchor",
            "insertdatetime",
            "advlist",
            "lists",
            "wordcount",
            "help",
            "quickbars",
            "emoticons",
            "inlinecss",
          ],
          toolbar:
            "undo redo | blocks fontfamily fontsize | " +
            "bold italic underline strikethrough | " +
            "align numlist bullist | " +
            "link image media table | " +
            "blockquote codesample | " +
            "forecolor backcolor removeformat | " +
            "charmap emoticons | " +
            "ltr rtl | " +
            "code fullscreen preview save print",
          autosave_ask_before_unload: true,
          autosave_interval: "30s",
          autosave_prefix: "{path}{query}-{id}-",
          autosave_restore_when_empty: false,
          autosave_retention: "2m",
          image_advtab: true,
          link_list: [
            { title: "My page 1", value: "https://www.tiny.cloud" },
            { title: "My page 2", value: "http://www.moxiecode.com" },
          ],
          image_list: [
            { title: "My page 1", value: "https://www.tiny.cloud" },
            { title: "My page 2", value: "http://www.moxiecode.com" },
          ],
          image_class_list: [
            { title: "None", value: "" },
            { title: "Some class", value: "class-name" },
          ],
          importcss_append: true,
          file_picker_callback: (callback: any, value: any, meta: any) => {
            if (meta.filetype === "file") {
              callback("https://www.google.com/logos/google.jpg", {
                text: "My text",
              });
            }
            if (meta.filetype === "image") {
              callback("https://www.google.com/logos/google.jpg", {
                alt: "My alt text",
              });
            }
            if (meta.filetype === "media") {
              callback("movie.mp4", {
                source2: "alt.ogg",
                poster: "https://www.google.com/logos/google.jpg",
              });
            }
          },
          image_caption: true,
          quickbars_selection_toolbar:
            "bold italic | quicklink h2 h3 blockquote quickimage quicktable",
          noneditable_class: "mceNonEditable",
          toolbar_mode: "sliding",
          branding: false,
          contextmenu: "link image table",
          skin: "oxide",
          content_css: "default",
          content_style:
            "body { font-family:Helvetica,Arial,sans-serif; font-size:16px }",
        }}
        onEditorChange={(v) => onChange(v)}
      />
    </div>
  );
}
