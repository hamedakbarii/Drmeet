"use client";

import { useEffect, useState } from "react";

import { toPersianDigits } from "@/lib/dateTimeHelper";

import { getPatientDiseases } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import MuiTable from "@/common/ui/table/muiTable";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useElectronicRecordCtx } from "../../context/electronic-record";

import { User } from "@/constants/enums";
import { IColumn } from "@/common/ui/table/muiTable";
import { IGetPatientDiseasesResponse } from "@/modules/dashboard/services/models/IGetPatientDiseasesResponse";

export const PatientDiseasesTable = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { centerId, isSearching },
    actions: { setIsSearching },
  } = useElectronicRecordCtx();

  const [diseasesList, setDiseasesList] =
    useState<IGetPatientDiseasesResponse | null>(null);
  const [pageNumber, setPageNumber] = useState(1);

  const { isPending: isLoading, onSubmit: getDiseasesList } =
    useAbortableCall<void>(async ({ signal }) => {
      if (!userInfo || !userInfo.userRoles.includes(User.Patient)) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Patient.)",
        );
        return;
      }

      const data = await getPatientDiseases(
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

      setDiseasesList(data);
      setIsSearching(false);
    });

  useEffect(() => {
    getDiseasesList();
  }, [pageNumber, isSearching]);

  const columns: IColumn<IGetPatientDiseasesResponse["list"][number]>[] = [
    {
      key: "receptionId",
      dataIndex: "receptionId",
      title: "کد پذیرش",
      render: (v) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "name",
      dataIndex: "name",
      title: "نام بیماری",
    },
    {
      key: "parentName",
      dataIndex: "parentName",
      title: "والد بیماری",
      render: (v) => v || "-",
    },
    {
      key: "description",
      dataIndex: "description",
      title: "توضیحات",
      render: (v) => v || "-",
    },
  ];

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={diseasesList?.list || []}
      pageNumber={diseasesList?.pagination.pageNumber}
      totalPages={diseasesList?.pagination.totalPages}
      totalCount={diseasesList?.pagination.totalCount}
      pageSize={diseasesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
    />
  );
};
