"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";
import { useParams } from "next/navigation";

import { toggleCenterDoctorService } from "@/modules/dashboard/services";
import { AccessControl } from "@/lib/accessControl";

import { ToggleButton } from "@/common/ui/toggleButton";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";

import { useCenterDoctorServicesCtx } from "../../context/centerDoctorServices";

import { IColumn } from "@/common/ui/table/muiTable";
import { User } from "@/constants/enums";
import { ItemType } from "../../context/centerDoctorServices";

export const Table = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const params = useParams<{ doctorId: string }>();
  const {
    states: { isLoading, servicesList, pageNumber, selectedService },
    actions: { setSelectedService, setPageNumber },
    handlers: { getServices },
  } = useCenterDoctorServicesCtx();

  const handleToggle = async (id: number, signal: AbortSignal) => {
    const { hasAccess, message } = AccessControl(
      [User.Center],
      userInfo?.userRoles
    );
    if (!hasAccess) {
      console.error(message);
      return;
    }

    if (!userInfo) return;

    const res = await toggleCenterDoctorService(
      {
        centerId: userInfo.user.personalInfo.customId,
        doctorId: +params.doctorId,
        servicesAvailableId: id,
      },
      { signal }
    );
    if (!res) return;

    toast.success(res.message);

    getServices({});
  };

  useEffect(() => {
    getServices({});
  }, [pageNumber]);

  const columns: IColumn<ItemType>[] = [
    {
      key: "doctorName",
      dataIndex: "doctorName",
      title: "پزشک",
      render: () => servicesList?.doctorInfo.fullName,
    },
    {
      key: "name",
      dataIndex: "name",
      title: "خدمت",
      render: (v) => <PopoverCol title={v} maxLengthValue={100} />,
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

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedService}
      columns={columns}
      loading={isLoading}
      data={servicesList?.service.list || []}
      pageNumber={servicesList?.service.pagination.pageNumber}
      totalPages={servicesList?.service.pagination.totalPages}
      totalCount={servicesList?.service.pagination.totalCount}
      pageSize={servicesList?.service.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedService(r)}
    />
  );
};
