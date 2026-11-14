"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { toggleCenterStatus } from "@/modules/dashboard/services";
import { AccessControl } from "@/lib/accessControl";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import MuiTable from "@/common/ui/table/muiTable";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { PopoverCol } from "@/common/ui/popoverCol";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useCentersCtx } from "../../context/centers";
import { ChangeStatusModal } from "./changeStatusModal";
import { LicenseModal } from "./licenseModal";
import { ChangeCenterPasswordModal } from "./changeCenterPasswordModal";
import { CenterBankAccountsModal } from "./centerBanksAccountsModal";
import { IColumn } from "@/common/ui/table/muiTable";
import { IGetCenterResponse } from "@/common/services/models/IGetCenterResponse";
import { CenterStatus, CenterStatusLabel, User } from "@/constants/enums";
import { ICONS } from "@/constants/icons";
import CenterSettingModal from "./centerSettingModal";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

const CenterTypeLabel: Record<number, string> = {
  0: "مطب",
  1: "کلینیک",
  2: "درمانگاه",
};

export const Table = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, centersList, pageNumber, selectedCenter },
    actions: { setPageNumber, setSelectedCenter },
    handlers: { getCentersList },
  } = useCentersCtx();

  const [actions, setActions] = useState({
    showChangeStatusModal: false,
    showLicenseModal: false,
    showChangeCenterPasswordModal: false,
    showBankAccountsModal: false,
    showSettingsModal: false,
  });

  const { isPending, onSubmit: onToggle } = useAbortableCall(
    async (values: { centerId: number; status: CenterStatus }, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Admin],
        userInfo?.userRoles,
      );
      if (!hasAccess) {
        console.error(message);
        return;
      }
      const res = await toggleCenterStatus(
        {
          centerId: values.centerId,
          status: values.status,
        },
        {
          signal,
        },
      );
      if (!res) return;
      return res.message;
    },
    (message) => {
      if (message) toast.success(message);
      setActions((prev) => ({
        ...prev,
        showChangeStatusModal: false,
      }));
      getCentersList({});
    },
  );

  useEffect(() => {
    getCentersList({});
  }, [pageNumber]);

  const columns: IColumn<IGetCenterResponse["list"][number]>[] = [
    {
      title: "تصویر",
      key: "mainPicture",
      dataIndex: "mainPicture",
      width: 70,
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
      title: "نام مرکز",
      width: 250,
      render: (v, r) => (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedCenter(r);
            setActions((prev) => ({
              ...prev,
              showBankAccountsModal: true,
            }));
          }}
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium text-right w-full flex justify-center items-center"
        >
          {v}
        </button>
      ),
    },
    {
      key: "centerTypes",
      dataIndex: "centerTypes",
      title: "نوع مرکز",
      width: 250,
      render: (v: number | null | undefined) => {
        if (v === null || v === undefined) return "-";
        return CenterTypeLabel[v] || "-";
      },
    },
    {
      key: "address",
      dataIndex: "address",
      title: "آدرس",
      width: 250,
      render: (v) => (v ? <PopoverCol title={v} maxLengthValue={50} /> : "-"),
    },
    {
      title: "وضعیت",
      key: "status",
      dataIndex: "status",
      width: 70,
      render: (_, row) => CenterStatusLabel[row.centerStatus],
    },
    {
      key: "centerStatus",
      dataIndex: "centerStatus",
      title: "عملیات",
      width: 150,
      render: (_, r) => (
        <div className="flex justify-center gap-1">
          <TooltipUI title="تغییر وضعیت" className="border border-black">
            <ButtonUI
              type="button"
              color={"inherit"}
              onClick={() => {
                setSelectedCenter(r);
                setActions((prev) => ({
                  ...prev,
                  showChangeStatusModal: true,
                }));
              }}
              className="!shadow-none !border-none !bg-transparent !min-w-fit"
            >
              <ICONS.ChangeStatus className="size-5" />
            </ButtonUI>
          </TooltipUI>
          <TooltipUI title="لایسنس">
            <ButtonUI
              type="button"
              color={"inherit"}
              onClick={() => {
                setSelectedCenter(r);
                setActions((prev) => ({ ...prev, showLicenseModal: true }));
              }}
              className="!shadow-none !border-none !bg-transparent !min-w-fit"
            >
              <ICONS.License className="size-5" />
            </ButtonUI>
          </TooltipUI>
          <TooltipUI title="تغییر پسورد">
            <ButtonUI
              type="button"
              color={"inherit"}
              onClick={() => {
                setSelectedCenter(r);
                setActions((prev) => ({
                  ...prev,
                  showChangeCenterPasswordModal: true,
                }));
              }}
              className="!shadow-none !border-none !bg-transparent !min-w-fit"
            >
              <ICONS.Eye className="size-5" />
            </ButtonUI>
          </TooltipUI>
          <TooltipUI title="تنظیمات">
            <ButtonUI
              type="button"
              color={"inherit"}
              onClick={() => {
                setSelectedCenter(r);
                setActions((prev) => ({
                  ...prev,
                  showSettingsModal: true,
                }));
              }}
              className="!shadow-none !border-none !bg-transparent !min-w-fit"
            >
              <ICONS.Settings className="size-5" />
            </ButtonUI>
          </TooltipUI>
        </div>
      ),
    },
  ];

  return (
    <>
      <MuiTable
        rowKey="id"
        columns={columns}
        selectedRow={selectedCenter}
        loading={isLoading}
        data={centersList?.list || []}
        pageNumber={centersList?.pagination.pageNumber}
        totalPages={centersList?.pagination.totalPages}
        totalCount={centersList?.pagination.totalCount}
        pageSize={centersList?.pagination.pageSize}
        onPaginationLoad={(pn) => setPageNumber(pn)}
        onClick={(r) => setSelectedCenter(r)}
      />
      {actions.showChangeStatusModal && selectedCenter && (
        <ChangeStatusModal
          disabled={isPending}
          onSubmit={onToggle}
          onClose={() =>
            setActions((prev) => ({
              ...prev,
              showChangeStatusModal: false,
            }))
          }
        />
      )}
      {actions.showLicenseModal && selectedCenter && (
        <LicenseModal
          disabled={isPending}
          onClose={() =>
            setActions((prev) => ({
              ...prev,
              showLicenseModal: false,
            }))
          }
        />
      )}
      {actions.showChangeCenterPasswordModal && selectedCenter && (
        <ChangeCenterPasswordModal
          centerId={selectedCenter.id}
          centerName={selectedCenter.name}
          disabled={isPending}
          onClose={() =>
            setActions((prev) => ({
              ...prev,
              showChangeCenterPasswordModal: false,
            }))
          }
        />
      )}
      {actions.showBankAccountsModal && selectedCenter && (
        <CenterBankAccountsModal
          centerId={selectedCenter.id}
          centerName={selectedCenter.name}
          onClose={() =>
            setActions((prev) => ({
              ...prev,
              showBankAccountsModal: false,
            }))
          }
        />
      )}
      {actions.showSettingsModal && selectedCenter && (
        <CenterSettingModal
          selectedCenter={selectedCenter}
          centerId={selectedCenter.id}
          onClose={() =>
            setActions((prev) => ({
              ...prev,
              showSettingsModal: false,
            }))
          }
        />
      )}
    </>
  );
};
