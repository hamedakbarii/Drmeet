// modules/dashboard/ui/sections/centerBank/table.tsx
"use client";
import MuiTable from "@/common/ui/table/muiTable";
import { useCentersBankCtx } from "../../context/centerBank";
import { IColumn } from "@/common/ui/table/muiTable";
import { ICenterBank } from "@/modules/dashboard/services/models/ICenterBank";

const CenterBankStatusLabel: Record<number, string> = {
  1: "فعال",
  2: "غیرفعال",
};

export const Table = () => {
  const {
    states: { isLoading, banksList, pageNumber },
    actions: { setPageNumber },
  } = useCentersBankCtx();

  // ❌ دیگر نیازی به useEffect نیست! 
  // Context خودش درخواست رو ارسال می‌کنه

  const columns: IColumn<ICenterBank>[] = [
    {
      key: "centerName",
      dataIndex: "centerName",
      title: "نام مرکز",
      width: 200,
    },
    {
      key: "bankName",
      dataIndex: "bankName",
      title: "نام بانک",
      width: 150,
    },
    {
      key: "accountNumber",
      dataIndex: "accountNumber",
      title: "شماره حساب",
      width: 180,
    },
    {
      key: "cardNumber",
      dataIndex: "cardNumber",
      title: "شماره کارت",
      width: 180,
    },
    {
      key: "iban",
      dataIndex: "iban",
      title: "شماره شبا",
      width: 200,
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      width: 100,
      render: (_, row) => CenterBankStatusLabel[row.status] || "-",
    },
    {
      key: "createdAt",
      dataIndex: "createdAt",
      title: "تاریخ ایجاد",
      width: 150,
      render: (v) => (v ? new Date(v).toLocaleDateString("fa-IR") : "-"),
    },
  ];

  return (
    <MuiTable
      rowKey="id"
      columns={columns}
      loading={isLoading}
      data={banksList?.list || []}
      pageNumber={banksList?.pagination.pageNumber}
      totalPages={banksList?.pagination.totalPages}
      totalCount={banksList?.pagination.totalCount}
      pageSize={banksList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
    />
  );
};