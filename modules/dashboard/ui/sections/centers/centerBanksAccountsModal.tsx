"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import MuiTable from "@/common/ui/table/muiTable";
import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";
import { getCenterBanks } from "@/modules/dashboard/services";

// انواع حساب (BankAccountType)
export enum BankAccountType {
  Loan = 1,
  Current = 2,
  Sharing = 3,
}

// طبقه‌بندی حساب (BankAccountClassification)
export enum BankAccountClassification {
  Commercial = 1,
  NonCommercial = 2,
}

interface IBankAccount {
  id: number;
  name: string;
  accountNumber: string;
  sheba: string;
  accountTypeId: number;
  branch: string;
  accountClassification: number;
  centerId: number;
  status: boolean;
}

interface IPagination {
  totalCount: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
}

interface IApiResponse {
  list: IBankAccount[];
  pagination: IPagination;
}

interface CenterBankAccountsModalProps {
  centerId: number;
  centerName: string;
  onClose: () => void;
}

// تابع کمکی برای دریافت نام نوع حساب
const getAccountTypeName = (typeId: number): string => {
  const types: { [key: number]: string } = {
    [BankAccountType.Loan]: "قرض‌الحسنه",
    [BankAccountType.Current]: "جاری",
    [BankAccountType.Sharing]: "تسهیمی",
  };
  return types[typeId] || "-";
};

// تابع کمکی برای دریافت نام طبقه‌بندی حساب
const getAccountClassificationName = (classificationId: number): string => {
  const classifications: { [key: number]: string } = {
    [BankAccountClassification.Commercial]: "تجاری",
    [BankAccountClassification.NonCommercial]: "غیر تجاری",
  };
  return classifications[classificationId] || "-";
};

export const CenterBankAccountsModal = ({
  centerId,
  centerName,
  onClose,
}: CenterBankAccountsModalProps) => {
  const [bankAccounts, setBankAccounts] = useState<IBankAccount[]>([]);
  const [pagination, setPagination] = useState<IPagination>({
    totalCount: 0,
    totalPages: 0,
    pageNumber: 1,
    pageSize: 10,
  });

  // لود حساب‌های بانکی با استفاده از useAbortableCall
  const { isPending, onSubmit: fetchBankAccounts } = useAbortableCall(
    async (_, { signal }) => {
      const res = await getCenterBanks({ CenterId: centerId }, { signal });
      if (!res || !res.data) return null;
      return res.data as IApiResponse;
    },
    (data: IApiResponse | null) => {
      if (data?.list) {
        setBankAccounts(data.list);
        setPagination(data.pagination);
      } else {
        setBankAccounts([]);
      }
    }
  );

  // لود در اولین رندر
  useEffect(() => {
    fetchBankAccounts({});
  }, []);

  const handleClose = () => {
    onClose();
  };

  // فرمت کردن شماره شبا
  const formatSheba = (sheba: string) => {
    if (!sheba) return "-";
    return sheba.replace(/(.{4})/g, "$1 ").trim();
  };

  // تعریف ستون‌های جدول
  const columns: IColumn<IBankAccount>[] = [
    {
      key: "name",
      dataIndex: "name",
      title: "نام حساب",
      width: 150,
    },
    {
      key: "branch",
      dataIndex: "branch",
      title: "شعبه",
      width: 120,
      render: (v) => v || "-",
    },
    {
      key: "accountNumber",
      dataIndex: "accountNumber",
      title: "شماره حساب",
      width: 180,
      render: (v) => (
        <span className="font-mono text-sm text-gray-700">{v}</span>
      ),
    },
    {
      key: "sheba",
      dataIndex: "sheba",
      title: "شماره شبا",
      width: 220,
      render: (v) => (
        <span className="font-mono text-sm text-blue-600 select-all">
          {formatSheba(v)}
        </span>
      ),
    },
    {
      key: "accountTypeId",
      dataIndex: "accountTypeId",
      title: "نوع حساب",
      width: 100,
      render: (v) => (
        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
          {getAccountTypeName(v)}
        </span>
      ),
    },
    {
      key: "accountClassification",
      dataIndex: "accountClassification",
      title: "طبقه‌بندی",
      width: 100,
      render: (v) => (
        <span
          className={`px-2 py-1 rounded text-xs ${
            v === BankAccountClassification.Commercial
              ? "bg-purple-100 text-purple-700"
              : "bg-orange-100 text-orange-700"
          }`}
        >
          {getAccountClassificationName(v)}
        </span>
      ),
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      width: 80,
      render: (v: boolean) => (
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            v ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {v ? "فعال" : "غیرفعال"}
        </span>
      ),
    },
  ];

  return (
    <DialogUI
      open
      onClose={handleClose}
      title={`حساب‌های بانکی - ${centerName}`}
      maxWidth="xl"
      fullWidth
    >
      <div className="p-4">
        {/* جدول حساب‌های بانکی با استفاده از MuiTable */}
        {bankAccounts.length === 0 && !isPending ? (
          <div className="text-center py-10 text-gray-500">
            <ICONS.Wallet className="size-10 mx-auto mb-2 text-gray-400" />
            <p>هیچ حساب بانکی برای این مرکز ثبت نشده است</p>
          </div>
        ) : (
          <MuiTable
            rowKey="id"
            columns={columns}
            loading={isPending}
            data={bankAccounts}
            pageNumber={pagination.pageNumber}
            totalPages={pagination.totalPages}
            totalCount={pagination.totalCount}
            pageSize={pagination.pageSize}
            onPaginationLoad={() => {}}
          />
        )}

        {/* دکمه بستن */}
        <div className="flex justify-end gap-2 pt-4 mt-4 border-t">
          <ButtonUI
            type="button"
            variant="outlined"
            color="secondary"
            onClick={handleClose}
            className="!px-4 !py-2"
          >
            بستن
          </ButtonUI>
        </div>
      </div>
    </DialogUI>
  );
};