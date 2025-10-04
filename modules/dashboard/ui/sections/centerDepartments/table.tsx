"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

import { toggleCenterDepartmentStatus } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";
import { ToggleButton } from "@/common/ui/toggleButton";

import { useCenterDepartmentsCtx } from "../../context/centerDepartments";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetCenterDepartmentsResponse } from "@/modules/dashboard/services/models/IGetCenterDepartmentsResponse";
import { User } from "@/constants/enums/user";

export const Table = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, departmentsList, pageNumber },
    actions: { setPageNumber, setSelectedDepartment },
    handlers: { getCenterDepartmentsList },
  } = useCenterDepartmentsCtx();

  const handleToggle = async (departmentId: number, signal: AbortSignal) => {
    if (!userInfo || User.Center !== userInfo.userType)
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
      );

    const res = await toggleCenterDepartmentStatus(
      {
        centerId: userInfo.user.id,
        departmentId,
      },
      { signal }
    );
    if (!res) return;

    const { message } = res;

    toast.success(message);
    getCenterDepartmentsList();
  };

  const columns: IColumn<IGetCenterDepartmentsResponse["list"][number]>[] = [
    {
      key: "name",
      dataIndex: "name",
      title: "نام",
      width: 120,
      render: (v) => <PopoverCol title={v} maxLengthValue={40} />,
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      width: 70,
      render: (v: boolean, r) => (
        <div className="flex justify-center">
          <ToggleButton
            currentStatus={v}
            onToggle={(_, signal) => handleToggle(r.id, signal)}
          />
        </div>
      ),
    },
  ];

  useEffect(() => {
    getCenterDepartmentsList();
  }, [pageNumber]);

  return (
    <MuiTable
      rowKey="id"
      loading={isLoading}
      columns={columns}
      data={departmentsList?.list || []}
      pageNumber={departmentsList?.pagination.pageNumber}
      totalPages={departmentsList?.pagination.totalPages}
      totalCount={departmentsList?.pagination.totalCount}
      pageSize={departmentsList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedDepartment(r)}
    />
  );
};
