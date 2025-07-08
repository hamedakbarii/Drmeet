import Link from "next/link";
import Image from "next/image";
import Grid from "@mui/material/Grid2";
import { Box } from "@mui/material";

import { ButtonUI } from "@/components/ui/buttonUI";

import { ICONS } from "@/constants/icons";
import { SearchParamsTypes } from "@/constants/types";
import { SearchResultModal } from "./searchResultModal";
import { Static_Services } from "@/services/static";
import SearchInput from "./searchInput";

interface HeaderProps {
  params?: SearchParamsTypes;
}

export const Header = async ({ params }: HeaderProps) => {
  const { getIranProvinces, getExpertises } = new Static_Services();
  const provincesPromise = getIranProvinces();
  const expertisesPromise = getExpertises();

  return (
    <section className="w-full flex flex-1 !flex-col lg:!flex-row justify-between !gap-5 !px-2">
      <Grid className="w-full lg:w-1/2 flex flex-1 items-center justify-center">
        <Grid className="flex flex-col items-center justify-center gap-2">
          <Image
            loading="eager"
            priority
            alt="logo"
            src="/images/drmeet.png"
            width={200}
            height={200}
            style={{
              width: "auto",
              height: "auto",
            }}
          />
          <Link href="/doctors" className="inline-block w-full">
            <ButtonUI
              fullWidth
              className="!shadow-none relative group !bg-[#00DAF5] !text-white border !border-[#00DAF5] hover:!bg-[#09c7e1] !py-2 !text-[15px] !font-semibold !rounded-xl"
            >
              <ICONS.ChevronRight className="size-5 absolute right-4 !opacity-0 group-hover:!opacity-100 !transition-opacity duration-200" />
              نمایش کل پزشکان
            </ButtonUI>
          </Link>
          <Link href="/" className="inline-block w-full">
            <ButtonUI
              fullWidth
              className="!shadow-none relative group !bg-gray-50 hover:!bg-gray-50/70 hover:!text-[#09c7e1] hover:!border-[#09c7e1] !text-[#00DAF5] !border !border-[#00DAF5] !font-semibold !text-[15px] !py-2 !rounded-xl"
            >
              <ICONS.ChevronRight className="size-5 absolute right-4 !opacity-0 group-hover:!opacity-100 !transition-opacity duration-200" />
              نظردهی به پزشک
            </ButtonUI>
          </Link>
        </Grid>
      </Grid>
      <Grid className="w-full lg:w-1/2 lg:pl-16">
        <Box className="bg-[#009BE0] pt-10 lg:pt-48 px-10 lg:px-24 pb-10 lg:pb-14 rounded-[3rem] lg:!rounded-b-[3rem] lg:!rounded-t-[0rem] text-center h-96 lg:h-[40rem]">
          <p className="flex justify-center items-center gap-3 flex-col text-white rounded-lg text-[1rem] lg:text-[1.5rem] mb-10">
            <span> در هر زمان و هر مکان با پزشک خود در ارتباط باشید</span>
            <span className="!font-bold">
              هم اکنون با پزشکان آنلاین مشورت کنید
            </span>
            <span>
              با پزشک خود در مورد یک تماس ویدیویی/صوتی خصوصی به راحتی از خانه
              خود مشورت کنید
            </span>
          </p>
          <SearchInput
            provincesPromise={provincesPromise}
            expertisesPromise={expertisesPromise}
          />
          <SearchResultModal params={params} />
        </Box>
      </Grid>
    </section>
  );
};
