import { HomeLayout } from "@/modules/home/ui/layout/homeLayout";

import { SearchParamsTypes } from "@/constants/types";

interface HomeProps {
  searchParams?: Promise<SearchParamsTypes>;
}

const Home = async ({ searchParams }: HomeProps) => {
  const params = await searchParams;

  return <HomeLayout searchParams={params} />;
};

export default Home;
