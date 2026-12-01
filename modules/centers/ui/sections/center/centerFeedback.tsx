"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createFeedback } from "@/modules/dashboard/services";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { ICONS } from "@/constants/icons";
import { cn } from "@/lib/cn";

const FEEDBACK_TYPES = ["پیشنهاد", "انتقاد", "تشکر"] as const;

type FeedbackType = (typeof FEEDBACK_TYPES)[number];

interface CenterFeedbackProps {
  centerId: number;
}

export const CenterFeedback = ({ centerId }: CenterFeedbackProps) => {
  const pathname = usePathname();
  const token = useAppCookieStore((s) => s.token);

  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [type, setType] = useState<FeedbackType>(FEEDBACK_TYPES[0]);
  const [text, setText] = useState("");
  const [textError, setTextError] = useState("");

  useEffect(() => {
    setIsLoggedIn(Boolean(token));
  }, [token]);

  const { isPending, onSubmit } = useAbortableCall(
    async ({ signal }) => {
      if (!isLoggedIn) {
        toast.error("برای ارسال پیام ابتدا وارد حساب کاربری خود شوید");
        return;
      }

      const trimmedText = text.trim();

      if (!trimmedText) {
        setTextError("متن پیام را وارد کنید");
        return;
      }

      const res = await createFeedback(
        {
          centerId,
          feedback: [
            {
              text: trimmedText,
              type,
              positivePoints: [],
              negativePoints: [],
            },
          ],
        },
        { signal },
      );

      if (!res) return;

      return res.message ?? "پیام شما با موفقیت ثبت شد";
    },
    (message) => {
      toast.success(message);
      setText("");
      setTextError("");
    },
  );

  return (
    <section id="feedback" className="container mx-auto px-4 py-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            ارتباط با ما
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            صندوق انتقادات و پیشنهادات
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 md:p-8 text-white">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />

          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mb-5">
              <ICONS.Chat className="size-6" />
            </div>

            <h3 className="text-lg font-bold mb-2">نظر شما برای ما ارزشمند است</h3>

            <p className="text-sm leading-7 text-white/80 text-justify">
              انتقادات، پیشنهادات و تجربه‌های خود از این مرکز را با ما به اشتراک
              بگذارید. پیام شما مستقیماً در پنل مدیریت مرکز نمایش داده می‌شود.
            </p>

            {isLoggedIn === false && (
              <div className="mt-6 rounded-2xl bg-white/10 p-4">
                <p className="text-xs leading-6 text-white/80 mb-3">
                  برای ثبت پیام و اعلام اطلاعات فرستنده، ابتدا وارد حساب کاربری
                  خود شوید.
                </p>
                <Link
                  href={`/login?redirectUrl=${pathname}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50 transition-colors"
                >
                  <ICONS.AuthCheck className="size-4" />
                  ورود به حساب
                </Link>
              </div>
            )}
          </div>
        </div>

        <form
          className="lg:col-span-2 rounded-3xl bg-white border border-slate-100 shadow-sm p-6 md:p-8 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-700">نوع پیام</p>
            <div className="flex flex-wrap gap-2">
              {FEEDBACK_TYPES.map((option) => (
                <button
                  key={option}
                  type="button"
                  disabled={isPending}
                  onClick={() => setType(option)}
                  className={cn(
                    "rounded-xl border px-4 py-2 text-sm transition-colors",
                    type === option
                      ? "border-blue-600 bg-blue-50 text-blue-700 font-medium"
                      : "border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <TextFieldUI
              multiline
              minRows={5}
              fullWidth
              disabled={isPending}
              label="متن پیام"
              value={text}
              onChange={(value) => {
                setText(value);
                if (textError) setTextError("");
              }}
              inputProps={{ maxLength: 1000 }}
            />
            <div className="flex items-center justify-between gap-3">
              <p className="text-rose-500 text-sm min-h-5">{textError}</p>
              <p className="text-xs text-slate-400">
                {text.length.toLocaleString("fa-IR")} / ۱۰۰۰
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <ButtonUI
              type="submit"
              loading={isPending}
              disabled={isLoggedIn === false}
              className="!text-base !px-7 !py-1.5"
            >
              ارسال پیام
            </ButtonUI>
          </div>
        </form>
      </div>
    </section>
  );
};
