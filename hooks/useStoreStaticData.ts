import { getCenters, getExpertises, getIranProvinces } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useAbortableCall } from "./useAbortableCall";

const useStoreStaticData = () => {
  const { dispatchCenters, dispatchExpertises, dispatchProvinces } =
    useAppLocalStorageStore((s) => s);

  const { onSubmit: getCentersData } = useAbortableCall(async ({ signal }) => {
    const res = await getCenters(
      {
        PageNumber: 1,
        PageSize: 50,
      },
      { signal }
    );

    if (!res || !res.data) return;

    const { list } = res.data;

    dispatchCenters(list);
  });

  const { onSubmit: getProvinces } = useAbortableCall<void>(
    async ({ signal }) => {
      const res = await getIranProvinces({ signal });

      if (!res || !res.data) return;

      const { data } = res;

      dispatchProvinces(data);
    }
  );

  const { onSubmit: getExpertisesData } = useAbortableCall<void>(
    async ({ signal }) => {
      const res = await getExpertises({ signal });

      if (!res || !res.data) return;

      const { data } = res;

      dispatchExpertises(data);
    }
  );

  return {
    getCentersData,
    getProvinces,
    getExpertisesData,
  };
};

export { useStoreStaticData };
