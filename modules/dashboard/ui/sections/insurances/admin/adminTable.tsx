"use client";

import { useCallback, useEffect, useMemo } from "react";
import Image from "next/image";
import { Checkbox } from "@mui/material";
import toast from "react-hot-toast";

import { toggleInsuranceStatus } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";
import { ToggleButton } from "@/common/ui/toggleButton";

import { useAdminInsurancesCtx } from "../../../context/insurances/adminInsurancesCtx";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetInsurancesResponse } from "@/modules/dashboard/services/models/IGetInsurancesResponse";
import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums";

interface BaseAdminTableProps {
  haveSelect?: false;
}

interface SelectableAdminTableProps {
  haveSelect: true;
  selectedBaseInsurances: number[];
  selectedSupplementInsurances: number[];
  onSelectBasicInsuranceChange: (ids: number[]) => void;
  onSelectSupplementInsuranceChange: (ids: number[]) => void;
}

type AdminTableProps = BaseAdminTableProps | SelectableAdminTableProps;

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const AdminTable = (props: AdminTableProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: {
      isLoading,
      insurancesList,
      pageNumber,
      isBaseInsurance,
      selectedInsurance,
    },
    actions: { setPageNumber, setSelectedInsurance },
    handlers: { getInsurancesList },
  } = useAdminInsurancesCtx();

  const haveSelect = props.haveSelect === true;

  const { onSubmit: handleToggle } = useAbortableCall(
    async (id: number, { signal }) => {
      if (
        !userInfo ||
        !userInfo.userRoles.some((r) => [User.Admin, User.Center].includes(r))
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin/Center.)"
        );

      const res = await toggleInsuranceStatus(id, { signal });
      if (!res) return;

      const { message } = res;

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);

      getInsurancesList({});
    }
  );

  const handleSelect = (id: number, checked: boolean) => {
    if (!haveSelect) return;

    if (checked) {
      if (!!isBaseInsurance) {
        const newList = [...props.selectedBaseInsurances, id];

        return props.onSelectBasicInsuranceChange(newList);
      } else {
        const newList = [...props.selectedSupplementInsurances, id];

        return props.onSelectSupplementInsuranceChange(newList);
      }
    }

    if (!!isBaseInsurance) {
      const newList = props.selectedBaseInsurances.filter((s) => s !== id);

      return props.onSelectBasicInsuranceChange(newList);
    } else {
      const newList = props.selectedSupplementInsurances.filter(
        (s) => s !== id
      );

      return props.onSelectSupplementInsuranceChange(newList);
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (!insurancesList || !haveSelect) return;

    const currentListIds = insurancesList.list.map((item) => item.id);

    if (checked) {
      if (!!isBaseInsurance) {
        const newList = [
          ...new Set([...props.selectedBaseInsurances, ...currentListIds]),
        ];
        return props.onSelectBasicInsuranceChange(newList);
      } else {
        const newList = [
          ...new Set([
            ...props.selectedSupplementInsurances,
            ...currentListIds,
          ]),
        ];
        return props.onSelectSupplementInsuranceChange(newList);
      }
    }

    if (!!isBaseInsurance) {
      const newList = props.selectedBaseInsurances.filter(
        (s) => !currentListIds.includes(s)
      );

      return props.onSelectBasicInsuranceChange(newList);
    } else {
      const newList = props.selectedSupplementInsurances.filter(
        (s) => !currentListIds.includes(s)
      );

      return props.onSelectSupplementInsuranceChange(newList);
    }
  };

  const handlePageChange = (pageNumber: number, pageSize: number) => {
    setPageNumber(pageNumber);
  };

  useEffect(() => {
    getInsurancesList({});
  }, [pageNumber]);

  const selectedAll = useMemo(() => {
    if (!haveSelect || !insurancesList) return false;

    if (!!isBaseInsurance) {
      if (props.selectedBaseInsurances.length === 0) return false;

      return insurancesList.list.every((s) =>
        props.selectedBaseInsurances.includes(s.id)
      );
    } else {
      if (props.selectedSupplementInsurances.length === 0) return false;

      return insurancesList.list.every((s) =>
        props.selectedSupplementInsurances.includes(s.id)
      );
    }
  }, [insurancesList, props]);

  const isSelected = useCallback(
    (id: number) => {
      if (!haveSelect) return false;

      if (!!isBaseInsurance)
        return props.selectedBaseInsurances.some((s) => s === id);

      return props.selectedSupplementInsurances.some((s) => s === id);
    },
    [props]
  );

  const columns: IColumn<IGetInsurancesResponse["list"][number]>[] = [
    {
      key: "picture",
      dataIndex: "picture",
      title: "تصویر",
      render: (v: string | null, row) => (
        <div className="flex justify-center">
          {v ? (
            <div className="relative size-10 rounded-full overflow-hidden">
              <Image fill src={BASE_URL + v} alt={row.name} unoptimized />
            </div>
          ) : (
            <ICONS.NoImage className="text-gray-500" />
          )}
        </div>
      ),
    },
    {
      key: "name",
      dataIndex: "name",
      title: "عنوان",
    },
    {
      key: "isBaseInsurance",
      dataIndex: "isBaseInsurance",
      title: "نوع بیمه",
      render: (v: boolean) => (
        <div className="flex justify-center">
          <BadgeUI
            label={v ? "پایه" : "تکمیلی"}
            varriant={v ? "success" : "primary"}
          />
        </div>
      ),
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      render: (v: boolean, r) => (
        <div className="flex justify-center">
          <ToggleButton
            currentStatus={v}
            onToggle={async () => await handleToggle(r.id)}
          />
        </div>
      ),
    },
  ];

  if (haveSelect) {
    columns.splice(0, 0, {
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
          checked={isSelected(v)}
          onClick={() => {
            const isChecked = !props.selectedBaseInsurances.includes(v);
            handleSelect(v, isChecked);
          }}
        />
      ),
    });

    columns.pop();
  }

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedInsurance}
      columns={columns}
      loading={isLoading}
      data={insurancesList?.list || []}
      pageNumber={insurancesList?.pagination.pageNumber}
      totalPages={insurancesList?.pagination.totalPages}
      totalCount={insurancesList?.pagination.totalCount}
      pageSize={insurancesList?.pagination.pageSize}
      onPaginationLoad={handlePageChange}
      onClick={(r) => setSelectedInsurance(r)}
    />
  );
};
