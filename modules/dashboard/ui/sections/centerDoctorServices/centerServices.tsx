import React, { useEffect, useMemo, useState } from "react";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getCenterAvailableServices } from "@/modules/dashboard/services";
import { cn } from "@/lib/cn";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";
import { Checkbox } from "@mui/material";
import { BadgeUI } from "@/common/ui/badgeUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useCenterDoctorServicesCtx } from "../../context/centerDoctorServices";

import { IGetCenterAvailableService } from "../../context/availableServices";
import { User } from "@/constants/enums/user";
import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";
import { Status } from "@/constants/enums/status";

const StatusOptions = [
  {
    label: "فعال",
    value: Status.Active,
  },
  {
    label: "غیرفعال",
    value: Status.DeActive,
  },
];

export const CenterServices = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { selectedServices },
    actions: { setSelectedServices },
  } = useCenterDoctorServicesCtx();

  const [centerServices, setCenterServices] =
    useState<IGetCenterAvailableService | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [status, setStatus] = useState<Status | null>(null);
  const [title, setTitle] = useState("");

  const { isPending, onSubmit: loadCenterServices } = useAbortableCall(
    async ({ reset }: { reset?: boolean }, { signal }) => {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      ) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

        return;
      }

      const { centerId } = workPlace;
      if (reset) {
        setTitle("");
      }

      const data = await getCenterAvailableServices(
        {
          centerId,
          Title: reset ? undefined : !!title ? title : undefined,
          Status: reset ? true : status !== null ? !!status : undefined,
          PageNumber: pageNumber,
          PageSize: 10,
        },
        {
          signal,
        }
      );
      if (!data) return;

      const services = data.user.servicesAvailable;

      return services;
    },
    (services) => {
      setCenterServices(services);
    },
    (error) => console.log("ERROR_IN_GETTING_CENTER_SERVICES", error)
  );

  useEffect(() => {
    loadCenterServices({});
  }, [pageNumber]);

  const selectedAll = useMemo(() => {
    if (selectedServices.length === 0 || !centerServices) return false;

    return centerServices.list.every((s) => selectedServices.includes(s.id));
  }, [centerServices, selectedServices]);

  const columns: IColumn<IGetCenterAvailableService["list"][number]>[] = [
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
    if (!centerServices) return;

    const currentListIds = centerServices.list.map((item) => item.id);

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

        <AutocompleteCustom
          disabled={isPending}
          fullWidth
          selectOption={StatusOptions}
          value={StatusOptions.find((o) => o.value === status) || null}
          onChange={(o) => {
            if (!o) return setStatus(Status.Active);

            return setStatus(o.value);
          }}
          label="وضعیت"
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
          data={centerServices?.list || []}
          pageNumber={centerServices?.pagination.pageNumber}
          totalPages={centerServices?.pagination.totalPages}
          totalCount={centerServices?.pagination.totalCount}
          pageSize={centerServices?.pagination.pageSize}
          onPaginationLoad={(pn) => setPageNumber(pn)}
        />
      </div>
    </div>
  );
};
