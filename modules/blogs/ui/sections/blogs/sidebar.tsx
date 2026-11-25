"use client";

import { usePathname, useRouter } from "next/navigation";
import { InputAdornment } from "@mui/material";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ICONS } from "@/constants/icons";

export const BlogFilterForm = () => {
  const router = useRouter();
  const pathname = usePathname();

  const handleReset = () => router.push(pathname);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="w-full min-h-[820px] space-y-2 border border-gray-300 rounded-lg shadow-xs max-w-md lg:overflow-hidden py-2"
    >
      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">عنوان مقاله</span>
        <TextFieldUI
          debounced
          queryKey="title"
          size="small"
          placeholder="جستجو بر اساس عنوان مقاله"
          className="w-3/4"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <ICONS.Search />
              </InputAdornment>
            ),
          }}
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">مرکز</span>
        <TextFieldUI
          debounced
          queryKey="center"
          size="small"
          placeholder="جستجو بر اساس مرکز"
          className="w-3/4"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <ICONS.Search />
              </InputAdornment>
            ),
          }}
        />
      </div>

      <div className="w-full flex items-center justify-center px-4 pt-2 gap-3">
        <ButtonUI
          type="submit"
          color="primary"
          endIcon={<ICONS.Search className="size-5" />}
          className="w-full max-w-xs !text-base !bg-primary"
        >
          جستجو
        </ButtonUI>
        <ButtonUI
          type="button"
          color="secondary"
          endIcon={<ICONS.Refresh className="size-5" />}
          className="w-full max-w-xs !text-base"
          onClick={handleReset}
        >
          بازنشانی
        </ButtonUI>
      </div>
    </form>
  );
};

const Sidebar = () => {
  return (
    <section className="hidden lg:block sticky right-0 top-20 w-full max-w-md">
      <BlogFilterForm />
    </section>
  );
};

export default Sidebar;
