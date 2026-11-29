"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

import { toggleAvailabeService } from "@/modules/dashboard/services";
import { ToggleButton } from "@/common/ui/toggleButton";
import { useConfirm } from "@/common/ui/confirmUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { useAvailableServicesCtx } from "../../context/availableServices";

import { IGetCenterAvailableService } from "../../context/availableServices";
import { IColumn } from "@/common/ui/table/muiTable";
import { User } from "@/constants/enums";
import { ICONS } from "@/constants/icons";
import { TooltipUI } from "@/common/ui/tooltipUI";

export const CenterTable = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const confirm = useConfirm();
  const {
    states: {
      isLoading,
      centerServicesList,
      pageNumber,
      selectedAvailableService,
    },
    actions: { setSelectedAvailableService, setPageNumber },
    handlers: { getServicesByCenter, deleteService },
  } = useAvailableServicesCtx();

  const handleToggle = async (
    servicesAvailableId: number,
    signal: AbortSignal,
  ) => {
    if (
      !workPlace ||
      !workPlace.centerId ||
      !userInfo ||
      !userInfo.userRoles.includes(User.Center)
    )
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)",
      );

    const { centerId } = workPlace;

    const res = await toggleAvailabeService(
      {
        centerId,
        servicesAvailableId,
      },
      { signal },
    );
    if (!res) return;

    const { message } = res;

    toast.success(message);
    getServicesByCenter();
  };

  const deleteHandler = async (id: number, name?: string) => {
    try {
      await confirm({
        description: `آیا از حذف خدمت «${name ?? "انتخاب شده"}» اطمینان دارید؟`,
        submitLabel: "حذف",
        cancelLabel: "انصراف",
      });
    } catch {
      return;
    }

    await deleteService(id);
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
    {
      key: "عملیات",
      dataIndex: "",
      title: "عملیات",
      render: (v, r) => (
        <div className="flex justify-center">
          <TooltipUI title="حذف">
            <ICONS.Remove
              className="text-red-500"
              size={18}
              onClick={() => deleteHandler(r.serviceId, r.name)}
            />
          </TooltipUI>
        </div>
      ),
    },
  ];

  useEffect(() => {
    getServicesByCenter();
  }, [pageNumber]);

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      selectedRow={
        selectedAvailableService as IGetCenterAvailableService["list"][number]
      }
      columns={columns}
      data={centerServicesList?.list || []}
      pageNumber={centerServicesList?.pagination.pageNumber}
      totalPages={centerServicesList?.pagination.totalPages}
      totalCount={centerServicesList?.pagination.totalCount}
      pageSize={centerServicesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedAvailableService(r)}
    />
  );
};
