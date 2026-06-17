"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { ButtonUI } from "@/common/ui/buttonUI";
import MuiTable from "@/common/ui/table/muiTable";
import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";
import {
  getCenterBanks,
  updateBankAccount,
  deleteBankAccount,
  createBankAccount,
  updateCenterBankStatus,
} from "@/modules/dashboard/services";
import {
  BankAccountType,
  BankAccountClassification,
  IBankAccount,
  IPagination,
  IApiResponse,
} from "./components/types/types";
import {
  EditBankAccountModal,
  UpdateBankAccountDTO,
} from "./components/EditBankAccountModal";
import { DeleteBankAccountModal } from "./components/DeleteBankAccountModal";
import {
  AddBankAccountModal,
  CreateBankAccountDTO,
} from "./components/AddBankAccountModal";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import {
  IUpdateBankAccountRequest,
  IDeleteBankAccountRequest,
  IUpdateBankAccountStatus,
} from "@/modules/dashboard/services/models/IBankAcountCenter";

// تابع‌های کمکی برای نام‌ها
const getAccountTypeName = (typeId: number): string => {
  const types: { [key: number]: string } = {
    [BankAccountType.Loan]: "قرض‌الحسنه",
    [BankAccountType.Current]: "جاری",
    [BankAccountType.Sharing]: "تسهیمی",
  };
  return types[typeId] || "-";
};

const getAccountClassificationName = (classificationId: number): string => {
  const classifications: { [key: number]: string } = {
    [BankAccountClassification.Commercial]: "تجاری",
    [BankAccountClassification.NonCommercial]: "غیر تجاری",
  };
  return classifications[classificationId] || "-";
};

export default function BankCenterAccountsPage() {
  const { userInfo } = useAppLocalStorageStore((s) => s);
  const centerId = userInfo!.user.personalInfo.customId;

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
  const [selectedAccount, setSelectedAccount] = useState<IBankAccount | null>(
    null,
  );

  // 1. لود حساب‌های بانکی
  const { isPending: isLoadingAccounts, onSubmit: fetchBankAccounts } =
    useAbortableCall(
      async (_, { signal }) => {
        const { data } = await getCenterBanks(
          {
            CenterId: centerId,
            PageNumber: pagination.pageNumber,
            PageSize: pagination.pageSize,
          },
          { signal },
        );
        console.log("data", data);
        return data as IApiResponse | null;
      },
      (data: IApiResponse | null) => {
        if (data) {
          setBankAccounts(data.list || []);
          setPagination(data.pagination || pagination);
        } else {
          setBankAccounts([]);
          toast.error("خطا در بارگذاری حساب‌ها");
        }
      },
    );

  // 2. ویرایش حساب
  // 2. ویرایش حساب - ✅ رفع branch undefined
  const { isPending: isUpdating, onSubmit: handleUpdate } = useAbortableCall(
    async (data: UpdateBankAccountDTO, { signal }) => {
      // ✅ رفع branch: undefined → string
      const updateBody: IUpdateBankAccountRequest = {
        centerId: centerId,
        id: data.id,
        name: data.name,
        accountNumber: data.accountNumber,
        sheba: data.sheba,
        accountTypeId: data.accountTypeId,
        accountClassification: data.accountClassification,
        branch: data.branch || "", // ✅ undefined → ""
      };

      const result = await updateBankAccount(updateBody, { signal });
      if (!result) {
        throw new Error("خطا در ویرایش حساب");
      }
      return result;
    },
    () => {
      toast.success("حساب بانکی با موفقیت ویرایش شد");
      setEditModalOpen(false);
      setSelectedAccount(null);
      fetchBankAccounts({});
    },
    () => {
      toast.error("خطا در ویرایش حساب");
    },
  );
  // 3. حذف حساب
  const { isPending: isDeleting, onSubmit: handleDelete } = useAbortableCall(
    async (_, { signal }) => {
      if (!selectedAccount) {
        throw new Error("حساب انتخاب نشده");
      }
      const result = await deleteBankAccount(
        {
          CenterId: String(centerId),
          CenterBankId: String(selectedAccount.id),
        },
        { signal },
      );
      console.log(result);
      if (!result) {
        throw new Error("خطا در حذف حساب");
      }
      return result;
    },
    () => {
      toast.success("حساب بانکی با موفقیت حذف شد");
      setDeleteModalOpen(false);
      setSelectedAccount(null);
      fetchBankAccounts({});
    },
    () => {
      console.log(String(centerId), String(selectedAccount?.id), "123");
      toast.error("خطا در حذف حساب");
    },
  );

  // 4. افزودن حساب جدید
  const { isPending: isCreating, onSubmit: handleCreate } = useAbortableCall(
    async (data: CreateBankAccountDTO, { signal }) => {
      if (data.status === true) {
        const existingActiveAccount = bankAccounts.find(
          (account) => account.status === true,
        );

        if (existingActiveAccount) {
          toast.error(
            `حساب فعال دیگری با نام "${existingActiveAccount.name}" نیز فعال میباشد.`,
          );
          throw new Error(
            `حساب فعال دیگری با نام "${existingActiveAccount.name}" از این نوع وجود دارد.`,
          );
        }
      }
      const result = await createBankAccount(data, { signal });
      if (!result) {
        throw new Error("خطا در افزودن حساب");
      }
      return result;
    },
    () => {
      toast.success("حساب بانکی با موفقیت افزوده شد");
      setAddModalOpen(false);
      fetchBankAccounts({});
    },
    () => {
      toast.error("خطا در افزودن حساب");
    },
  );
  const { isPending: isUpdatingStatus, onSubmit: handleUpdateStatus } =
    useAbortableCall(
      async (params: { accountId: number; newStatus: boolean }, { signal }) => {
        const statusBody: IUpdateBankAccountStatus = {
          centerId: Number(centerId),
          centerBankId: params.accountId,
          status: params.newStatus,
        };
        const result = await updateCenterBankStatus(statusBody, { signal });
        if (!result) {
          throw new Error("خطا در تغییر وضعیت");
        }
        const existingActiveAccount = bankAccounts.find(
          (account) =>
            account.status === true && account.id !== params.accountId,
        );
        if (existingActiveAccount) {
          toast.error(
            `حساب فعال دیگری با نام "${existingActiveAccount.name}" نیز فعال میباشد.`,
          );
          return null;
        }

        setBankAccounts((prev) =>
          prev.map((account) =>
            account.id === params.accountId
              ? { ...account, status: params.newStatus }
              : account,
          ),
        );
        return result;
      },

      (params: { accountId: number; newStatus: boolean }) => {
        toast.success("وضعیت حساب با موفقیت تغییر کرد");

        console.log("params", params);

        console.log("bankAccounts", bankAccounts);
      },
      () => {
        toast.error("خطا در تغییر وضعیت حساب");
        fetchBankAccounts({});
      },
    );
  // فرمت شبا
  const formatSheba = (sheba: string) => {
    if (!sheba) return "-";
    return sheba.replace(/(.{4})/g, "$1 ").trim();
  };

  // باز کردن مودال‌ها
  const openEditModal = (account: IBankAccount) => {
    setSelectedAccount(account);
    setEditModalOpen(true);
  };

  const openDeleteModal = (account: IBankAccount) => {
    setSelectedAccount(account);
    setDeleteModalOpen(true);
  };

  // لود اولیه
  useEffect(() => {
    fetchBankAccounts({});
  }, [centerId]);

  // ستون‌های جدول
  const columns: IColumn<IBankAccount>[] = [
    {
      key: "name",
      dataIndex: "name",
      title: "نام حساب",
      width: 180,
      render: (value) => (
        <div className="font-medium text-gray-900 truncate">{value}</div>
      ),
    },
    {
      key: "branch",
      dataIndex: "branch",
      title: "شعبه",
      width: 140,
      render: (value) => value || <span className="text-gray-400">-</span>,
    },
    {
      key: "accountNumber",
      dataIndex: "accountNumber",
      title: "شماره حساب",
      width: 160,
      render: (value) => (
        <span className="font-mono text-sm bg-gray-50 px-2 py-1 rounded">
          {value}
        </span>
      ),
    },
    {
      key: "sheba",
      dataIndex: "sheba",
      title: "شماره شبا",
      width: 220,
      render: (value) => (
        <span
          className="font-mono text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded select-all cursor-copy"
          title={value}
        >
          {formatSheba(value)}
        </span>
      ),
    },
    {
      key: "accountTypeId",
      dataIndex: "accountTypeId",
      title: "نوع",
      width: 100,
      render: (value) => (
        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
          {getAccountTypeName(value)}
        </span>
      ),
    },
    {
      key: "accountClassification",
      dataIndex: "accountClassification",
      title: "طبقه‌بندی",
      width: 110,
      render: (value) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === BankAccountClassification.Commercial
              ? "bg-purple-100 text-purple-800"
              : "bg-orange-100 text-orange-800"
          }`}
        >
          {getAccountClassificationName(value)}
        </span>
      ),
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      width: 90,
      render: (value: boolean, record) => (
        <span
          onClick={() => {
            if (!isUpdatingStatus) {
              handleUpdateStatus({
                accountId: record.id,
                newStatus: !value,
              });
            }
          }}
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {value ? "فعال" : "غیرفعال"}
        </span>
      ),
    },
    {
      key: "actions",
      title: "عملیات",
      width: 120,
      render: (_, record) => (
        <div className="flex items-center gap-1">
          <ButtonUI
            variant="text"
            color="primary"
            size="small"
            onClick={() => openEditModal(record)}
            title="ویرایش"
            className="!p-1 !h-8 !w-8"
          >
            <ICONS.Pencil className="size-4" />
          </ButtonUI>
          <ButtonUI
            variant="text"
            color="error"
            size="small"
            onClick={() => openDeleteModal(record)}
            title="حذف"
            className="!p-1 !h-8 !w-8"
          >
            <ICONS.Trash className="size-4" />
          </ButtonUI>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* هدر */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">حساب‌های بانکی</h1>
          <p className="text-gray-600 mt-1">مدیریت حساب‌های بانکی مرکز</p>
        </div>
        <ButtonUI
          variant="contained"
          color="primary"
          onClick={() => setAddModalOpen(true)}
          startIcon={<ICONS.Plus className="size-5" />}
          size="large"
          className="!px-6"
        >
          افزودن حساب جدید
        </ButtonUI>
      </div>

      {/* جدول */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {bankAccounts.length === 0 && !isLoadingAccounts ? (
          <div className="text-center py-20 px-6">
            <ICONS.Wallet className="size-20 mx-auto mb-6 text-gray-300" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              هیچ حساب بانکی ثبت نشده است
            </h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              برای مدیریت تراکنش‌های مالی، ابتدا حساب‌های بانکی مرکز را ثبت
              کنید.
            </p>
            <ButtonUI
              variant="contained"
              color="primary"
              size="large"
              onClick={() => setAddModalOpen(true)}
              className="!px-8"
            >
              <ICONS.Plus className="size-5 mr-2" />
              افزودن اولین حساب
            </ButtonUI>
          </div>
        ) : (
          <MuiTable
            rowKey="id"
            columns={columns}
            loading={isLoadingAccounts}
            data={bankAccounts}
            pageNumber={pagination.pageNumber}
            totalPages={pagination.totalPages}
            totalCount={pagination.totalCount}
            pageSize={pagination.pageSize}
            onPaginationLoad={(pageNumber) => {
              setPagination((prev) => ({ ...prev, pageNumber }));
              fetchBankAccounts({});
            }}
          />
        )}
      </div>

      {/* مودال‌ها */}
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

      <DeleteBankAccountModal
        open={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setSelectedAccount(null);
        }}
        account={selectedAccount}
        onConfirm={handleDelete}
        isLoading={isDeleting}
      />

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
