"use client";

import { useState, useEffect } from "react";

import { getCenterSelectList } from "@/common/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useElectronicRecordCtx } from "../../context/electronic-record";

import { ICONS } from "@/constants/icons";
import { ISelectListParams } from "@/constants/types";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

export const Filter = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { centerId, isSearching, isInitialLoading },
    actions: { setCenterId, setIsSearching, setIsInitialLoading },
  } = useElectronicRecordCtx();

  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  // اضافه کردن هوک برای تنظیم مرکز پیش‌فرض
  useEffect(() => {
    const setDefaultCenter = async () => {
      if (!userInfo || centerId !== null) {
        setIsInitialLoading(false);
        return;
      }
      
      try {
        const data = await getCenterSelectList(
          {
            Q: "",
            PatientId: userInfo.user.personalInfo.customId,
            PageNumber: 1,
            PageSize: 1, // فقط اولین مرکز رو بگیر
          },
          { signal: new AbortController().signal },
        );
        
        if (data && data.list.length > 0) {
          const firstCenter = data.list[0];
          setCenterId(firstCenter.id);
          
          // آپشن‌ها رو هم تنظیم کن
          setCenterOptions([{
            label: firstCenter.name,
            value: firstCenter.id,
          }]);
        }
      } catch (error) {
        console.error("Error loading default center:", error);
      } finally {
        setIsInitialLoading(false);
      }
    };

    setDefaultCenter();
  }, [userInfo, centerId, setCenterId, setIsInitialLoading]);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    setIsSearching(true);
  };

  const loadCenterOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    if (!userInfo) return;
    const data = await getCenterSelectList(
      {
        Q: params.searchedValue,
        PatientId: userInfo.user.personalInfo.customId,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal },
    );
    if (!data) return;

    const newOptions = data.list.map((item) => ({
      label: item.name,
      value: item.id,
    }));

    setCenterOptions((prev) =>
      params.PageNumber === 1 ? newOptions : [...prev, ...newOptions],
    );

    return data;
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-center gap-2 lg:max-w-xs"
    >
      <AutocompleteCustom
        disabled={isSearching || isInitialLoading}
        label="مرکز"
        fullWidth
        selectOption={centerOptions}
        value={centerOptions.find((c) => c.value === centerId) || null}
        onChange={(o) => setCenterId(o ? o.value : null)}
        onLoadMore={loadCenterOptions}
      />
      <ButtonUI
        disabled={isSearching || isInitialLoading}
        type="submit"
        className="!w-fit lg:!h-fit !bg-primary disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit"
      >
        {isSearching || isInitialLoading ? (
          <ICONS.Loader className="size-5 animate-spin" />
        ) : (
          <ICONS.Search className="size-5" />
        )}
      </ButtonUI>
    </form>
  );
};