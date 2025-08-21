import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { getCenters, getExpertises, getIranProvinces } from "@/common/services";

const useStoreStaticData = () => {
  const { dispatchCenters, dispatchExpertises, dispatchProvinces } =
    useAppLocalStorageStore((s) => s);

  const getCenter = async () => {
    const res = await getCenters({
      PageNumber: 1,
      PageSize: 50,
    });

    if (!res || !res.data) return;

    const { list } = res.data;

    dispatchCenters(list);
  };

  const getProvinces = async () => {
    const res = await getIranProvinces();

    if (!res || !res.data) return;

    const { data } = res;

    dispatchProvinces(data);
  };

  const getExpertisesData = async () => {
    const res = await getExpertises();

    if (!res || !res.data) return;

    const { data } = res;

    dispatchExpertises(data);
  };

  return {
    getCenter,
    getProvinces,
    getExpertisesData,
  };
};

export { useStoreStaticData };
