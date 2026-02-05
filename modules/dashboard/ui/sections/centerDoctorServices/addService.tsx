"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { Checkbox } from "@mui/material";

import {
  getCenterAvailableServices,
  updateDoctorAvailableServices,
} from "@/modules/dashboard/services";
import { AccessControl } from "@/lib/accessControl";
import { cn } from "@/lib/cn";

import { SubmitButtons } from "@/common/ui/submitButtons";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import MuiTable, { IColumn } from "@/common/ui/table/muiTable";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { useCenterDoctorServicesCtx } from "../../context/centerDoctorServices";

import { User } from "@/constants/enums";
import { IGetCenterAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetCenterAvailableServicesResponse";
import { ICONS } from "@/constants/icons";

interface AddServiceProps {
  onClose: () => void;
}
type IGetCenterAvailableService =
  IGetCenterAvailableServicesResponse["user"]["servicesAvailable"];

export const AddService = ({ onClose }: AddServiceProps) => {
  const params = useParams<{ doctorId: string }>();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { servicesList },
    handlers: { getServices },
  } = useCenterDoctorServicesCtx();

  const [selectedServices, setSelectedServices] = useState<number[]>(
    servicesList?.service.list.map((item) => item.id) || []
  );
  const [centerServicesList, setCenterServicesList] =
    useState<IGetCenterAvailableService | null>(null);
  const [title, setTitle] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const handleClose = () => {
    setSelectedServices([]);
    onClose();
  };

  const handleSelect = (id: number, checked: boolean) => {
    if (checked) {
      const newList = [...selectedServices, id];

      return setSelectedServices(newList);
    }

    const newList = selectedServices.filter((s) => s !== id);

    return setSelectedServices(newList);
  };

  const handleSelectAll = (checked: boolean) => {
    if (!centerServicesList) return;

    const currentListIds = centerServicesList.list.map((item) => item.id);

    if (checked) {
      const newList = [...new Set([...selectedServices, ...currentListIds])];

      return setSelectedServices(newList);
    }

    const newList = selectedServices.filter((s) => !currentListIds.includes(s));

    return setSelectedServices(newList);
  };

  const selectedAll = useMemo(() => {
    if (selectedServices.length === 0 || !centerServicesList) return false;

    return centerServicesList.list.every((s) =>
      selectedServices.includes(s.id)
    );
  }, [centerServicesList, selectedServices]);

  const { isPending: isLoading, onSubmit: getCenterServices } =
    useAbortableCall(
      async (values: { reset?: boolean }, { signal }) => {
        const { hasAccess, message } = AccessControl(
          [User.Center],
          userInfo?.userRoles
        );

        if (!hasAccess) {
          console.error(message);
          return null;
        }

        if (!workPlace || !workPlace.centerId) return null;
        const { centerId } = workPlace;

        if (values.reset) {
          setTitle("");
        }

        const data = await getCenterAvailableServices(
          {
            centerId,
            Title: values.reset ? undefined : !!title ? title : undefined,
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
      (data) => {
        if (!data) return;

        const servicesAvailable = data.user.servicesAvailable;
        setCenterServicesList(servicesAvailable);
      }
    );

  const { isPending, onSubmit } = useAbortableCall(
    async (e: React.FormEvent<HTMLFormElement>, { signal }) => {
      e.preventDefault();
      e.stopPropagation();

      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!workPlace || !workPlace.centerId) return null;

      const { centerId } = workPlace;
      const res = await updateDoctorAvailableServices(
        {
          centerId,
          doctorId: +params.doctorId,
          servicesAvailableId: selectedServices,
        },
        { signal }
      );

      if (!res) return null;

      return res.message;
    },
    async (message) => {
      if (!message) return;

      toast.success(message);
      getServices({});
      handleClose();
    },
    (error) => console.log("ERROR_IN_ADD_CONSULTATION_FORM", error)
  );

  useEffect(() => {
    getCenterServices({});
  }, [pageNumber]);

  const columns: IColumn<IGetCenterAvailableService["list"][number]>[] = [
    {
      key: "id",
      dataIndex: "id",
      width: 40,
      title: (
        <Checkbox
          size="small"
          color="primary"
          checked={selectedAll}
          onClick={() => handleSelectAll(!selectedAll)}
        />
      ),
      render: (v) => (
        <Checkbox
          size="small"
          color="primary"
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
  ];

  return (
    <DialogUI open title="افزودن تعرفه" onClose={handleClose}>
      <form onSubmit={onSubmit} className="space-y-3 h-full">
        <div className="w-full flex items-start gap-2 sm:max-w-xs">
          <TextFieldUI
            disabled={isLoading}
            label="عنوان"
            fullWidth
            value={title}
            onChange={(v) => setTitle(v)}
          />

          <ButtonUI
            disabled={isLoading}
            type="button"
            className="!w-fit lg:!h-fit !px-3 !py-2.5 !min-w-fit"
            onClick={() => getCenterServices({ reset: false })}
          >
            {isLoading ? (
              <ICONS.Loader className="size-5 animate-spin" />
            ) : (
              <ICONS.Search className="size-5" />
            )}
          </ButtonUI>
          <ButtonUI
            disabled={isLoading}
            type="button"
            color="secondary"
            className="!w-fit lg:!h-fit !px-3 !py-2.5 !min-w-fit"
            onClick={() => getCenterServices({ reset: true })}
          >
            <ICONS.Refresh
              className={cn("size-5", isLoading && "animate-spin")}
            />
          </ButtonUI>
        </div>
        <div className="space-y-2 h-10/12">
          <MuiTable
            rowKey="id"
            loading={isLoading}
            columns={columns}
            data={centerServicesList?.list || []}
            pageNumber={centerServicesList?.pagination.pageNumber}
            totalPages={centerServicesList?.pagination.totalPages}
            totalCount={centerServicesList?.pagination.totalCount}
            pageSize={centerServicesList?.pagination.pageSize}
            onPaginationLoad={(pn) => setPageNumber(pn)}
          />
        </div>

        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3 sm:col-span-2">
          <SubmitButtons
            loading={isPending}
            disabled={isPending}
            onCancel={handleClose}
          />
        </div>
      </form>
    </DialogUI>
  );
};
