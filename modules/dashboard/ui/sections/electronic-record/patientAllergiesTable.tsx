"use client";

import { useEffect, useState } from "react";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getPatientAllergies } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";

import { useElectronicRecordCtx } from "../../context/electronic-record";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetPatientAllergiesResponse } from "@/modules/dashboard/services/models/IGetPatientAllergiesResponse";
import { User } from "@/constants/enums";

export const PatientAllergiesTable = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { centerId, isSearching, isInitialLoading },
    actions: { setIsSearching },
  } = useElectronicRecordCtx();

  const [allergiesList, setAllergiesList] =
    useState<IGetPatientAllergiesResponse | null>(null);
  const [pageNumber, setPageNumber] = useState(1);

  const { isPending: isLoading, onSubmit: getAllergiesList } =
    useAbortableCall<void>(async ({ signal }) => {
      if (!centerId) {
        console.warn("Center ID is not selected yet.");
        return;
      }

      if (!userInfo || !userInfo.userRoles.includes(User.Patient)) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Patient.)",
        );
        return;
      }

      const data = await getPatientAllergies(
        {
          centerId: centerId,
          PatientId: userInfo.user.personalInfo.customId,
          CenterRemoteId: centerId || undefined,
          PageNumber: isSearching ? 1 : pageNumber,
          PageSize: 10,
        },
        {
          signal,
        },
      );
      if (!data) return;

      setAllergiesList(data);
      setIsSearching(false);
    });

  useEffect(() => {
    // اگر مرکز انتخاب نشده یا در حال بارگذاری اولیه است، درخواست نزن
    if (centerId === null || isInitialLoading) return;

    getAllergiesList();
  }, [pageNumber, isSearching, centerId, isInitialLoading]); // اضافه کردن وابستگی‌ها

  const columns: IColumn<IGetPatientAllergiesResponse["list"][number]>[] = [
    {
      key: "allergiesSignTitle",
      dataIndex: "allergiesSignTitle",
      title: "عنوان",
    },
    {
      key: "allergiesGroupTitle",
      dataIndex: "allergiesGroupTitle",
      title: "عنوان گروه",
      render: (v) => v || "-",
    },
    {
      key: "comment",
      dataIndex: "comment",
      title: "توضیحات",
      render: (v) => v || "-",
    },
  ];

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={allergiesList?.list || []}
      pageNumber={allergiesList?.pagination.pageNumber}
      totalPages={allergiesList?.pagination.totalPages}
      totalCount={allergiesList?.pagination.totalCount}
      pageSize={allergiesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
    />
  );
};
