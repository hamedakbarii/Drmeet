"use client";
import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import MuiTable from "@/common/ui/table/muiTable";
import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";
import {
  getCenterBanks,
  updateBankAccount,
  deleteBankAccount,
  createBankAccount,
} from "@/modules/dashboard/services";
import {
  BankAccountType,
  BankAccountClassification,
  IBankAccount,
  IPagination,
  IApiResponse,
} from "./components/types";
import { EditBankAccountModal, UpdateBankAccountDTO } from "./components/EditBankAccountModal";
import { DeleteBankAccountModal } from "./components/DeleteBankAccountModal";
import { AddBankAccountModal, CreateBankAccountDTO } from "./components/AddBankAccountModal";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";



// تابع کمکی برای نام نوع حساب
const getAccountTypeName = (typeId: number): string => {
  const types: { [key: number]: string } = {
    [BankAccountType.Loan]: "قرض‌الحسنه",
    [BankAccountType.Current]: "جاری",
    [BankAccountType.Sharing]: "تسهیمی",
  };
  return types[typeId] || "-";
};

// تابع کمکی برای نام طبقه‌بندی
const getAccountClassificationName = (classificationId: number): string => {
  const classifications: { [key: number]: string } = {
    [BankAccountClassification.Commercial]: "تجاری",
    [BankAccountClassification.NonCommercial]: "غیر تجاری",
  };
  return classifications[classificationId] || "-";
};

export default function BankCenterAccountsPage() {
  const { userInfo, centerSettings, revalidateCenterSettings } =
      useAppLocalStorageStore((s) => s);
  
      const CenterId = userInfo!.user.personalInfo.customId
      

  const [bankAccounts, setBankAccounts] = useState<IBankAccount[]>([]);
  const [pagination, setPagination] = useState<IPagination>({
    totalCount: 0,
    totalPages: 0,
    pageNumber: 1,
    pageSize: 10,
  });

  // مودال‌ها
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<IBankAccount | null>(null);

  // لود حساب‌های بانکی
  const { isPending, onSubmit: fetchBankAccounts } = useAbortableCall(
    async (_, { signal }) => {
      const res = await getCenterBanks({ CenterId }, { signal });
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
  }, [CenterId]);

  // فرمت کردن شماره شبا
  const formatSheba = (sheba: string) => {
    if (!sheba) return "-";
    return sheba.replace(/(.{4})/g, "$1 ").trim();
  };

  // ویرایش حساب
  const { onSubmit: handleUpdate, isPending: isUpdating } = useAbortableCall(
    async (data: UpdateBankAccountDTO) => {
      return await updateBankAccount(data);
    },
    (result: any) => {
      if (result?.success) {
        toast.success("حساب بانکی با موفقیت ویرایش شد");
        setEditModalOpen(false);
        setSelectedAccount(null);
        fetchBankAccounts({});
      } else {
        toast.error(result?.message || "خطا در ویرایش حساب");
      }
    }
  );

  // حذف حساب
  const { onSubmit: handleDelete, isPending: isDeleting } = useAbortableCall(
    async (id: number) => {
      return await deleteBankAccount({CenterId , });
    },
    (result: any) => {
      if (result?.success) {
        toast.success("حساب بانکی با موفقیت حذف شد");
        setDeleteModalOpen(false);
        setSelectedAccount(null);
        fetchBankAccounts({});
      } else {
        toast.error(result?.message || "خطا در حذف حساب");
      }
    }
  );

  // افزودن حساب جدید
  const { onSubmit: handleCreate, isPending: isCreating } = useAbortableCall(
    async (data: CreateBankAccountDTO) => {
      return await createBankAccount(data);
    },
    (result: any) => {
      if (result?.success) {
        toast.success("حساب بانکی با موفقیت افزوده شد");
        setAddModalOpen(false);
        fetchBankAccounts({});
      } else {
        toast.error(result?.message || "خطا در افزودن حساب");
      }
    }
  );

  // باز کردن مودال ویرایش
  const openEditModal = (account: IBankAccount) => {
    setSelectedAccount(account);
    setEditModalOpen(true);
  };

  // باز کردن مودال حذف
  const openDeleteModal = (account: IBankAccount) => {
    setSelectedAccount(account);
    setDeleteModalOpen(true);
  };

  // تایید حذف
  const confirmDelete = () => {
    if (selectedAccount) {
      handleDelete(selectedAccount.id);
    }
  };

  // ستون‌های جدول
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
      width: 240,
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
    {
      key: "actions",
      title: "عملیات",
      width: 150,
      render: (_, record) => (
        <div className="flex items-center gap-2">
          <ButtonUI
            variant="text"
            color="primary"
            size="small"
            onClick={() => openEditModal(record)}
            title="ویرایش"
          >
            <ICONS.Pencil className="size-4" />
          </ButtonUI>
          <ButtonUI
            variant="text"
            color="error"
            size="small"
            onClick={() => openDeleteModal(record)}
            title="حذف"
          >
            <ICONS.Trash className="size-4" />
          </ButtonUI>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      {/* هدر صفحه */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            حساب‌های بانکی
          </h1>
          <p className="text-gray-600 mt-1">{centerName}</p>
        </div>
        <ButtonUI
          variant="contained"
          color="primary"
          onClick={() => setAddModalOpen(true)}
          startIcon={<ICONS.Plus className="size-5" />}
        >
          افزودن حساب جدید
        </ButtonUI>
      </div>

      {/* جدول */}
      <div className="bg-white rounded-lg shadow">
        {bankAccounts.length === 0 && !isPending ? (
          <div className="text-center py-16">
            <ICONS.Wallet className="size-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500 text-lg">هیچ حساب بانکی ثبت نشده است</p>
            <ButtonUI
              variant="outlined"
              color="primary"
              className="mt-4"
              onClick={() => setAddModalOpen(true)}
            >
              افزودن اولین حساب
            </ButtonUI>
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
      </div>

      {/* مودال ویرایش */}
      <EditBankAccountModal
        open={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setSelectedAccount(null);
        }}
        account={selectedAccount}
        onSubmit={handleUpdate}
        isLoading={isUpdating}
      />

      {/* مودال حذف */}
      <DeleteBankAccountModal
        open={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setSelectedAccount(null);
        }}
        account={selectedAccount}
        onConfirm={confirmDelete}
        isLoading={isDeleting}
      />

      {/* مودال افزودن */}
      <AddBankAccountModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        centerId={centerId}
        onSubmit={handleCreate}
        isLoading={isCreating}
      />
    </div>
  );
}