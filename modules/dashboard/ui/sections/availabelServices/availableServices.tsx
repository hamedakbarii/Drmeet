import React, { useEffect, useMemo, useState } from "react";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getAvailableServices } from "@/modules/dashboard/services";
import { cn } from "@/lib/cn";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";
import { Checkbox } from "@mui/material";
import { BadgeUI } from "@/common/ui/badgeUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useAvailableServicesCtx } from "../../context/availableServices";

import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";
import { IGetAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetAvailableServicesResponse";
import { User } from "@/constants/enums/user";

export const AvailableServices = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { selectedServices },
    actions: { setSelectedServices },
  } = useAvailableServicesCtx();

  const [availableServices, setAvailableServices] =
    useState<IGetAvailableServicesResponse | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [title, setTitle] = useState("");

  const { isPending, onSubmit: loadCenterServices } = useAbortableCall(
    async ({ reset }: { reset?: boolean }, { signal }) => {
      if (!userInfo || !userInfo.userRoles.includes(User.Center)) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );
        return;
      }

      if (reset) {
        setTitle("");
      }

      const data = await getAvailableServices(
        {
          Title: reset ? undefined : !!title ? title : undefined,
          Status: true,
          PageNumber: pageNumber,
          PageSize: 10,
        },
        {
          signal,
        }
      );
      if (!data) return;

      return data;
    },
    (services) => {
      setAvailableServices(services);
    },
    (error) => console.log("ERROR_IN_GETTING_CENTER_SERVICES", error)
  );

  useEffect(() => {
    loadCenterServices({});
  }, [pageNumber]);

  const selectedAll = useMemo(() => {
    if (selectedServices.length === 0 || !availableServices) return false;

    return availableServices.list.every((s) => selectedServices.includes(s.id));
  }, [availableServices, selectedServices]);

  const columns: IColumn<IGetAvailableServicesResponse["list"][number]>[] = [
    {
      key: "id",
      dataIndex: "id",
      width: 40,
      title: (
        <Checkbox
          size="small"
          color="secondary"
          checked={selectedAll}
          onClick={() => handleSelectAll(!selectedAll)}
        />
      ),
      render: (v) => (
        <Checkbox
          size="small"
          color="secondary"
          checked={selectedServices.some((s) => s === v)}
          onClick={() => {
            const isChecked = !selectedServices.includes(v);
            handleSelect(v, isChecked);
          }}
        />
      ),
    },
    {
      key: "name",
      dataIndex: "name",
      title: "عنوان",
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      render: (v: boolean) => (
        <div className="flex justify-center">
          <BadgeUI
            label={v ? "فعال" : "غیرفعال"}
            varriant={v ? "success" : "error"}
          />
        </div>
      ),
    },
  ];

  const handleSelect = (id: number, checked: boolean) => {
    if (checked) {
      const newList = [...selectedServices, id];

      return setSelectedServices(newList);
    }

    const newList = selectedServices.filter((s) => s !== id);

    return setSelectedServices(newList);
  };

  const handleSelectAll = (checked: boolean) => {
    if (!availableServices) return;

    const currentListIds = availableServices.list.map((item) => item.id);

    if (checked) {
      const newList = [...new Set([...selectedServices, ...currentListIds])];

      return setSelectedServices(newList);
    }

    const newList = selectedServices.filter((s) => !currentListIds.includes(s));

    return setSelectedServices(newList);
  };

  return (
    <div className="h-full space-y-3">
      <div className="w-full flex items-start gap-2 sm:max-w-sm">
        <TextFieldUI
          disabled={isPending}
          label="عنوان"
          fullWidth
          value={title}
          onChange={(v) => setTitle(v)}
        />

        <ButtonUI
          disabled={isPending}
          type="button"
          className="!w-fit lg:!h-fit !bg-secondary disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit"
          onClick={() => loadCenterServices({})}
        >
          {isPending ? (
            <ICONS.Loader className="size-5 animate-spin" />
          ) : (
            <ICONS.Search className="size-5" />
          )}
        </ButtonUI>
        <ButtonUI
          disabled={isPending}
          type="button"
          className="!min-w-fit !px-3 !py-2.5 !bg-transparent disabled:!bg-gray-300/50 opacity-60 hover:opacity-100 !border !border-gray-300 !shadow-sm"
          onClick={() => loadCenterServices({ reset: true })}
        >
          <ICONS.Refresh
            className={cn(
              "size-5",
              isPending ? "animate-spin" : "text-sky-600 "
            )}
          />
        </ButtonUI>
      </div>

      <div className="h-11/12">
        <MuiTable
          loading={isPending}
          rowKey="id"
          columns={columns}
          data={availableServices?.list || []}
          pageNumber={availableServices?.pagination.pageNumber}
          totalPages={availableServices?.pagination.totalPages}
          totalCount={availableServices?.pagination.totalCount}
          pageSize={availableServices?.pagination.pageSize}
          onPaginationLoad={(pn) => setPageNumber(pn)}
        />
      </div>
    </div>
  );
};
