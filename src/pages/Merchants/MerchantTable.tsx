import React from "react";
import { Table, Button, Space, Switch } from "antd";
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import "../../styles/MerchantTable.css";

interface Merchant {
  key: string;
  id?: number;
  name: string;
  email: string;
  mobileNumber: string;
  commercialRegistrationNumber?: string;
  businessName?: string;
  activeWallets?: string;
  escrowAmount?: string;
  status: string;
  merchant: any;
}

interface MerchantTableProps {
  data: Merchant[];
  loading: boolean;
  pagination: {
    totalItems: number;
    currentPage: number;
    totalPages: number;
    pageSize: number;
  };
  pageSize?: number;
  onView: (record: Merchant) => void;
  onEdit: (record: Merchant) => void;
  onDelete: (record: Merchant) => void;
  onReset: (record: Merchant) => void;
  onStatusChange: (record: Merchant, newStatus: boolean) => void;
  onPageChange: (page: number, pageSize: number) => void;
}

const MerchantTable: React.FC<MerchantTableProps> = ({
  data,
  loading,
  pagination,
  onView,
  onEdit,
  onDelete,
  onReset,
  onStatusChange,
  onPageChange,
}) => {
  const { isLoading } = useSelector((state: any) => state.General);
  const columns = [
    {
      title: "Id",
      dataIndex: "id",
      key: "id",
      render: (_: any, __: any, index: number) => {
        const { currentPage, pageSize } = pagination;
        return (currentPage - 1) * pageSize + index + 1;
      },
      className: "custom_table_td",
    },
    {
      title: "Business Name",
      dataIndex: "merchant", // This is where we reference the 'merchant' object
      key: "businessName",
      render: (merchant: any) => merchant?.businessName || "-",
      className: "custom_table_td",
    },
    {
      title: "Contact Person",
      dataIndex: "name",
      key: "name",
      render: (_: any, record: any) =>
        record.name ||
        `${record.firstName || ""} ${record.lastName || ""}`.trim() ||
        "-",
      className: "custom_table_td",
    },

    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (text: string) => text || "-",
      className: "custom_table_td",
    },
    {
      title: "Phone",
      dataIndex: "mobileNumber",
      key: "mobileNumber",
      render: (text: string) => text || "-",
    },
    {
      title: "CR Number",
      dataIndex: "merchant", // This is where we reference the 'merchant' object
      key: "commercialRegistrationNumber",
      render: (merchant: any) => merchant?.commercialRegistrationNumber || "-",
      className: "custom_table_td",
    },
    {
      title: "Active Wallets",
      dataIndex: "activeWallets", // This is where we reference the 'merchant' object
      key: "activeWallets",
      render: (text: string) => text || "-",
      className: "custom_table_td",
    },
    {
      title: "Escrow Amount",
      dataIndex: "escrowAmount", // This is where we reference the 'merchant' object
      key: "escrowAmount",
      render: (text: string) => text || "-",
      className: "custom_table_td",
    },
    {
      title: "Reset Password",
      dataIndex: "resetPassword", // Keeping this if it's required elsewhere
      key: "resetPassword",
      render: (_: any, record: Merchant) => (
        <Button
          type="default" // Makes the button gray
          style={{
            backgroundColor: "#d9d9d9",
            color: "#000",
            border: "none",
          }}
          onClick={() => onReset(record)}
        >
          Reset
        </Button>
      ),
      className: "custom_table_td",
    },

    {
      title: "Status",
      dataIndex: "isActive", // Use 'isActive' for the status logic
      key: "isActive",
      render: (isActive: boolean, record: Merchant) => (
        <Switch
          checked={isActive} // Directly bind to `isActive`
          onChange={(checked) => onStatusChange(record, checked)}
        />
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: Merchant) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => onView(record)}
          />
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          />
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(record)}
          />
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
        pagination.totalItems > 10
          ? {
              total: pagination.totalItems,
              current: pagination.currentPage,
              pageSize: pagination.pageSize || 10, // Default page size of 10, can be adjusted dynamically
              onChange: onPageChange, // Handle page change
              showSizeChanger: false, // Allow user to change page size
              // pageSizeOptions: ["10", "20", "30", "50", "100"], // Options for different page sizes
              onShowSizeChange: (current, size) => onPageChange(current, size), // Adjust page size
            }
          : false // Hide pagination if totalItems <= 10
      }
      rowKey="key"
    />
  );
};

export default MerchantTable;
