import { getTop12ExpertisesList } from "@/modules/home/services";
import { CategoryCard } from "./categoryCard";

const CategoryList = async () => {
  const data = await getTop12ExpertisesList();

  if (!data) return null;

  return data.map((c) => (
    <CategoryCard
      key={c.id}
      title={c.name}
      imageSrc={!!c.icon ? c.icon : "/images/noPhoto.png"}
      href={`/doctors?expertiseId=${c.id}`}
    />
  ));
};

export { CategoryList };
