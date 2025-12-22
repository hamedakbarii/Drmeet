"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";
import { useParams } from "next/navigation";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { toggleCenterDoctorService } from "@/modules/dashboard/services";
import { ToggleButton } from "@/common/ui/toggleButton";
import MuiTable from "@/common/ui/table/muiTable";

import { useCenterDoctorServicesCtx } from "../../context/centerDoctorServices";

import { IGetCenterAvailableService } from "../../context/availableServices";
import { IColumn } from "@/common/ui/table/muiTable";
import { User } from "@/constants/enums/user";

export const Table = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const params = useParams<{ doctorId: string }>();
  const {
    states: {
      isLoading,
      centerDoctorServicesList,
      pageNumber,
      selectedService,
    },
    actions: { setSelectedService, setPageNumber },
    handlers: { getServices },
  } = useCenterDoctorServicesCtx();

  const handleToggle = async (
    servicesAvailableId: number,
    signal: AbortSignal
  ) => {
    if (
      !workPlace ||
      !workPlace.centerId ||
      !userInfo ||
      !userInfo.userRoles.includes(User.Center)
    )
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
      );

    const { centerId } = workPlace;

    const res = await toggleCenterDoctorService(
      {
        centerId,
        doctorId: +params.doctorId,
        servicesAvailableId,
      },
      { signal }
    );
    if (!res) return;

    const { message } = res;

    toast.success(message);
    getServices();
  };

  const columns: IColumn<IGetCenterAvailableService["list"][number]>[] = [
    {
      key: "name",
      dataIndex: "name",
      title: "عنوان",
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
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
    getServices();
  }, [pageNumber]);

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedService}
      columns={columns}
      loading={isLoading}
      data={centerDoctorServicesList?.list || []}
      pageNumber={centerDoctorServicesList?.pagination.pageNumber}
      totalPages={centerDoctorServicesList?.pagination.totalPages}
      totalCount={centerDoctorServicesList?.pagination.totalCount}
      pageSize={centerDoctorServicesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedService(r)}
    />
  );
};
