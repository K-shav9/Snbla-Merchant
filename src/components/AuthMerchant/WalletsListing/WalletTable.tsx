import React from "react";
import { Button, Space, Table } from "antd";
import { useSelector } from "react-redux";
import { EyeOutlined, EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import "../../../styles/MerchantTable.css"; // Assuming styles remain the same
import { formatDateToMonthDDYYYY, formatMoney } from "../../../utils/constants";
import riyal from "../../../assets/img/riyal_icon.png";
import { useTranslation } from "react-i18next";
import { Tooltip } from "antd";
import { TransactionIcon } from "../../../icons/icons";

interface Wallet {
  key: string;
  id?: number;
  firstName?: string;
  lastName?: string;
  email?: string;
  goalAmount?: string;
  goalName?: string;
  status?: string;
  investedAmount?: string;
  remainingAmount?: string;
  lastInvestedDate?: string;
  merchants?: any;
}

interface WalletTableProps {
  data: Wallet[];
  loading: boolean;
  pagination: {
    totalItems: number;
    currentPage: number;
    totalPages: number;
    pageSize: number;
  };
  pageSize?: number;
  onPageChange: (page: number, pageSize: number) => void;
  onView: (wallet: Wallet) => void;
  onAddVoucher: (wallet: Wallet) => void;
  onSort: (field: string) => void; // ✅ Accepts a string (column name)
}

const WalletTable: React.FC<WalletTableProps> = ({
  data,
  // loading,
  pagination,
  onPageChange,
  onView,
  onAddVoucher,
  onSort
}) => {
  const { isLoading } = useSelector((state: any) => state.General);

  const { t } = useTranslation();
  const getStatusLabel = (status) => {
    switch (status) {
      case "SETTLED":
        return t("WALLETS.IN_PROGRESS");
      case "COMPLETED":
        return t("WALLETS.COMPLETED");
      case "REDEEMED":
        return t("WALLETS.PURCHASED");
      default:
        return "-"; // Default case if status doesn't match
    }
  };

  // Define columns without Status and Action columns
  const columns = [
    // {
    //   title: t("WALLETS.ORDER_ID"),
    //   dataIndex: "orderId",
    //   key: "orderId",
    //   render: (text: string) => text || "-",
    //   className: "custom_table_td",
    // },
    // {
    //   title: t("WALLETS.BUSINESS_NAME"),
    //   dataIndex: "merchants",
    //   key: "businessName",
    //   render: (merchants: any) => merchants?.businessName || "-",
    //   className: "custom_table_td",
    // },
    // {
    //   title: t("WALLETS.WALLET_ID"),
    //   dataIndex: "id",
    //   key: "id",
    //   render: (id: number) => id || "-",
    //   className: "custom_table_td",
    // },
    {
      title: t("WALLETS.ID"),
      dataIndex: "id",
      key: "id",
      // render: (_: any, __: any, index: number) => {
      //   const { currentPage, pageSize } = pagination;
      //   return (currentPage - 1) * pageSize + index + 1;
      // },
      render: (id: number) => {
        return id;
      },
      // sorter: (a, b) => a.id - b.id, // Numeric sorting

      className: "custom_table_td",
    },

    {
      title: t("WALLETS.USER_ID"),
      dataIndex: "user",
      key: "id",
      render: (user: any) => user?.id || "-",
      // sorter: (a, b) => (a.user?.id || 0) - (b.user?.id || 0), // Numeric sorting
      className: "custom_table_td",
    },
    {
      title: t("PICK_GOAL.PACKAGE"),
      dataIndex: "goalName",
      key: "goalName",
      render: (text: string) => text || "-",
      // sorter: (a, b) => (a.goalName || "").localeCompare(b.goalName || ""),
      className: "custom_table_td",
    },
    {
      title: t("WALLETS.EMAIL"),
      dataIndex: "user",
      key: "email",
      render: (user: any) => user?.email || "-",
      className: "custom_table_td",
    },
    {
      title: t("WALLETS.GOAL_AMOUNT"),
      dataIndex: "targetAmount",
      key: "targetAmount",
      className: "custom_table_td",
      sorter: true, // Enables sorting
      onHeaderCell: () => ({
        onClick: () => onSort("targetAmount"), // Calls sorting function
      }),
      render: (text: number) =>
        text ? (
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <img
              src={riyal}
              alt="SAR"
              style={{ width: "10px", height: "15px" }}
            />
            {formatMoney(text)}
          </span>
        ) : (
          "-"
        ),
      // sorter: (a, b) => (a.targetAmount || 0) - (b.targetAmount || 0),
    },
    // {
    //   title: t("WALLETS.INVESTED_AMOUNT"),
    //   dataIndex: "balance",
    //   key: "balance",
    //   render: (text: number) =>
    //     text ? (
    //       <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
    //         <img
    //           src={riyal}
    //           alt="SAR"
    //           style={{ width: "10px", height: "15px" }}
    //         />
    //         {formatMoney(text)}
    //       </span>
    //     ) : (
    //       "-"
    //     ),
    //   sorter: (a, b) => (a.balance || 0) - (b.balance || 0),
    // },
    {
      title: t("WALLETS.INVESTED_AMOUNT"),
      dataIndex: "balance",
      key: "balance",
      className: "custom_table_td",
      sorter: true, // Enables sorting
      onHeaderCell: () => ({
        onClick: () => onSort("balance"), // Calls sorting function
      }),
      render: (text: number) =>
        text ? (
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <img
              src={riyal}
              alt="SAR"
              style={{ width: "10px", height: "15px" }}
            />
            {formatMoney(text)}
          </span>
        ) : (
          "-"
        ),
    },

    {
      title: t("WALLETS.REMAINING_AMOUNT"),
      dataIndex: "remainingAmount",
      key: "remainingAmount",
      className: "custom_table_td",
      sorter: true, // Enables sorting
      onHeaderCell: () => ({
        onClick: () => onSort("remainingAmount"), // Calls sorting function
      }),
      render: (text: number) =>
        text ? (
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <img
              src={riyal}
              alt="SAR"
              style={{ width: "10px", height: "15px" }}
            />
            {formatMoney(text)}
          </span>
        ) : (
          "-"
        ),
      // sorter: (a, b) => (a.remainingAmount || 0) - (b.remainingAmount || 0),
    },

    {
      title: t("WALLETS.LAST_INVESTED_DATE"),
      dataIndex: "updatedAt",
      key: "updatedAt",
      className: "custom_table_td",
      sorter: true, // Enables sorting
      onHeaderCell: () => ({
        onClick: () => onSort("updatedAt"), // Calls sorting function
      }),
      render: (text: string) => (text ? formatDateToMonthDDYYYY(text) : "-"),
    },
    {
      title: t("TRANSACTIONS.TABLE_HEADERS.STATUS"),
      dataIndex: "status",
      key: "status",
      render: (status: Text) => getStatusLabel(status) || "-",
      className: "custom_table_td",
    },
    {
      title: "Action",
      key: "action",
      className: "custom_table_td",
      render: (_: any, wallet: any) => (
        <Space>
          <Tooltip title="View">
            <Button
              type="link"
              icon={<TransactionIcon isActive />}
              onClick={() => onView(wallet)}
            />
          </Tooltip>
          <Tooltip title="Add Voucher">
            <Button
              type="link"
              icon={<PlusOutlined />}
              onClick={() => onAddVoucher(wallet)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];
  return (
    <Table
      columns={columns}
      dataSource={data}
      loading={isLoading}
      pagination={
        pagination?.totalItems > 10
          ? {
            total: pagination.totalItems,
            current: pagination.currentPage,
            pageSize: pagination.pageSize || 10,
            onChange: onPageChange,
            showSizeChanger: false,
          }
          : false
      }
    />
  );
};

export default WalletTable;
