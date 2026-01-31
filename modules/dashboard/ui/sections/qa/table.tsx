"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

import { ToShamsiDate } from "@/lib/dateTimeHelper";
import { AccessControl } from "@/lib/accessControl";
import { toggleQAStatus } from "@/modules/dashboard/services";

import MuiTable from "@/common/ui/table/muiTable";
import { ToggleButton } from "@/common/ui/toggleButton";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { useQACtx } from "../../context/qa";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetQAResponse } from "@/modules/dashboard/services/models/IGetQAResponse";
import { User } from "@/constants/enums";

export const Table = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading, qaList, pageNumber, selectedQA },
    actions: { setPageNumber, setSelectedQA },
    handlers: { getQAList },
  } = useQACtx();

  const handleToggle = async (
    values: { id: number; status: boolean },
    signal: AbortSignal
  ) => {
    const { hasAccess, message } = AccessControl(
      [User.Center],
      userInfo?.userRoles
    );
    if (!hasAccess) {
      console.error(message);
      return;
    }

    if (!workPlace || !workPlace.centerId) return;

    const { centerId } = workPlace;

    const res = await toggleQAStatus(
      {
        centerId,
        centerQuestionAnwsersId: values.id,
        status: values.status,
      },
      { signal }
    );
    if (!res) return;

    toast.success(res.message);

    getQAList();
  };

  useEffect(() => {
    getQAList();
  }, [pageNumber]);

  const columns: IColumn<IGetQAResponse["list"][number]>[] = [
    {
      key: "question",
      dataIndex: "question",
      title: "سوال",
    },
    {
      key: "text",
      dataIndex: "text",
      title: "جواب",
    },
    {
      key: "createDate",
      dataIndex: "createDate",
      title: "تاریخ ثبت",
      render: (v: string) => ToShamsiDate(v),
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      render: (v: boolean, r) => (
        <div className="flex justify-center">
          <ToggleButton
            currentStatus={v}
            onToggle={(status, signal) =>
              handleToggle({ status, id: r.id }, signal)
            }
          />
        </div>
      ),
    },
  ];

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedQA}
      columns={columns}
      loading={isLoading}
      data={qaList?.list || []}
      pageNumber={qaList?.pagination.pageNumber}
      totalPages={qaList?.pagination.totalPages}
      totalCount={qaList?.pagination.totalCount}
      pageSize={qaList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedQA(r)}
    />
  );
};
