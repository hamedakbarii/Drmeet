import { getCenters, getExpertises } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useAbortableCall } from "./useAbortableCall";
import {
  getCenterTypes,
  getIranCities,
  getIranProvinces,
} from "@/modules/dashboard/services";
import { ISelectListParams } from "@/constants/types";

const useStoreStaticData = () => {
  const { dispatchCenters, dispatchExpertises } = useAppLocalStorageStore(
    (s) => s
  );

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

  const getProvincesList = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
      const data = await getIranProvinces(
        {
          Title: params.searchedValue,
          PageNumber: params.PageNumber,
          PageSize: params.PageSize,
        },
        {
          signal,
        }
      );
      if (!data) return;

      return data;
    } catch (error) {
      console.log("ERROR_IN_GETTING_PROVINCES", error);
    }
  };

  const getCitiesList = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
      const data = await getIranCities(
        {
          Title: params.searchedValue,
          PageNumber: params.PageNumber,
          PageSize: params.PageSize,
        },
        {
          signal,
        }
      );
      if (!data) return;

      return data;
    } catch (error) {
      console.log("ERROR_IN_GETTING_CITIES", error);
    }
  };

  const getCenterTypeList = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
      const data = await getCenterTypes(
        {
          Title: params.searchedValue,
          Status: true,
          PageNumber: params.PageNumber,
          PageSize: params.PageSize,
        },
        {
          signal,
        }
      );
      if (!data) return;

      return data;
    } catch (error) {
      console.log("ERROR_IN_GETTING_CITIES", error);
    }
  };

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
    getProvincesList,
    getCitiesList,
    getCenterTypeList,
    getExpertisesData,
  };
};

export { useStoreStaticData };
