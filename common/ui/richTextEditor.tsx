"use client";

import { useRef, useState } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import type { EditorConfig } from "@ckeditor/ckeditor5-core";
import Editor from "@/ckeditor5/build/ckeditor";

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
  const editorRef = useRef<any>(null);

  const editorConfiguration: EditorConfig = {
    language: {
      content: "fa",
      ui: "fa",
      textPartLanguage: [
        {
          title: "فارسی",
          languageCode: "fa",
        },
        {
          title: "انگلیسی",
          languageCode: "en",
        },
      ],
    },
    toolbar: {
      shouldNotGroupWhenFull: true,
    },
    fontFamily: {
      options: [
        "B Nazanin",
        "B Zar",
        "B Lotus",
        "B Titr",
        "B Jadid",
        "B Traffic",
        "Mitra",
        "Bodoni",
        "Times New Roman",
        "Tahoma",
        "Arial",
      ],
      supportAllValues: true,
    },
    fontSize: {
      options: [12, 14, 16, 18, 24, 36],
      supportAllValues: true,
    },
    htmlSupport: {
      allow: [
        {
          name: /.*/,
          attributes: true,
          classes: true,
          styles: true,
        },
      ],
    },
    removePlugins: [
      "AIAssistant",
      "CKBox",
      "CKFinder",
      "EasyImage",
      "MultiLevelList",
      "RealTimeCollaborativeComments",
      "RealTimeCollaborativeTrackChanges",
      "RealTimeCollaborativeRevisionHistory",
      "PresenceList",
      "Comments",
      "TrackChanges",
      "TrackChangesData",
      "RevisionHistory",
      "Pagination",
      "WProofreader",
      "MathType",
      "SlashCommand",
      "Template",
      "DocumentOutline",
      "FormatPainter",
      "TableOfContents",
      "PasteFromOfficeEnhanced",
      "CaseChange",
      "Title",
    ],
  };

  // TODO: Modify the fonts
  return (
    <div className="relative size-full h-10/12">
      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-50">
          <ICONS.Loader className="size-5 animate-spin text-gray-500" />
          <p className="text-sm">در حال آماده‌سازی ویرایشگر...</p>
        </div>
      )}
      <CKEditor
        disabled={disabled}
        editor={Editor}
        config={editorConfiguration}
        onReady={(e: any) => {
          if (editorRef.current && e !== editorRef.current) {
            editorRef.current?.ui?.view?.toolbar?.element?.remove();
          }

          e.keystrokes.set(
            "Ctrl+S",
            (keyEvtData: KeyboardEvent, cancel: () => void) => {
              // handleSave();
              cancel();
            }
          );

          e.keystrokes.set(
            "Cmd+S",
            (keyEvtData: KeyboardEvent, cancel: () => void) => {
              // handleSave();
              cancel();
            }
          );

          e?.ui
            ?.getEditableElement()
            ?.parentElement?.insertBefore(
              e?.ui?.view?.toolbar?.element,
              e?.ui?.getEditableElement()
            );
          editorRef.current = e;
          setIsLoading(false);
        }}
        onError={(error, { willEditorRestart }) => {
          console.log("ckEditor error :", error);

          if (willEditorRestart) {
            editorRef.current?.ui?.view?.toolbar?.element?.remove();
          }
        }}
        data={value}
        onChange={(event, editor) => {
          const currentDate = editor.getData();
          onChange(currentDate);
        }}
      />
    </div>
  );
}
