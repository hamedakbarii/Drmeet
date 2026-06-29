import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ICONS } from "@/constants/icons";
import { cn } from "@/lib/cn";

const SidebarMobile = () => {
  let isLoading;

  return (
    <div className="w-11/12 mx-auto lg:w-[45%] h-full p-4 rounded-lg border border-gray-300 flex flex-col gap-5">
      <div className="w-full flex items-center gap-2">
        <span className="w-24">عنوان :</span>
        <TextFieldUI
          label="جستجو بر اساس عنوان مقاله"
          debounced
          queryKey="title"
        />
      </div>

      <div className="w-full flex items-center gap-2">
        <span className="w-24">مرکز :</span>
        <TextFieldUI label="جستجو بر اساس مرکز" debounced queryKey="center" />
      </div>

      <div className="flex justify-center items-center gap-4">
        <ButtonUI
          type="submit"
          className="!w-fit !min-w-fit lg:!h-fit !px-3 !py-[9.5px]"
        >
          {isLoading ? (
            <ICONS.Loader className="size-5 animate-spin" />
          ) : (
            <ICONS.Search className="size-5" />
          )}
        </ButtonUI>
        <ButtonUI
          disabled={isLoading}
          color="secondary"
          className="!w-fit !min-w-fit lg:!h-fit !px-3 !py-[9.5px]"
          // onClick={() => getCentersList({ reset: true })}
        >
          <ICONS.Refresh
            className={cn("size-5", isLoading && "animate-spin")}
          />
        </ButtonUI>
      </div>
    </div>
  );
};

export default SidebarMobile;
