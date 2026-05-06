import React from "react";
import { Table, Button, Space, Switch } from "antd";
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import "../../styles/MerchantTable.css";
import { formatDateToMonthDDYYYY } from "../../utils/constants";

interface User {
  key: string;
  id?: number;
  name?: string;
  firstName: string;
  lastName: string;
  email?: string;
  dateOfBirth?: string;
  referralCode?: string;
  userName?: string;
  mobileNumber: string;
  status: string;
  gender?: string;
  dob?: string; // Consider using Date type if handling date operations
  totalRef?: number;
  rank?: number;
  referredBy?: string;
  platform?: string;
  appVersion?: string;
  registrationDate?: string;
}

interface UserTableProps {
  data: User[];
  loading: boolean;
  pagination: {
    totalItems: number;
    currentPage: number;
    totalPages: number;
    pageSize: number;
  };
  pageSize?: number;
  onView: (record: User) => void;
  onEdit: (record: User) => void;
  onDelete: (record: User) => void;
  onStatusChange: (record: User, newStatus: boolean) => void;
  onPageChange: (page: number, pageSize: number) => void;
}

const UserTable: React.FC<UserTableProps> = ({
  data,
  loading,
  pagination,
  onView,
  onEdit,
  onDelete,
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
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (text: string) => text || "-",
      className: "custom_table_td",
    },
    {
      title: "Mobile",
      dataIndex: "mobileNumber",
      key: "mobileNumber",
      render: (text: string) => text || "-",
    },
    {
      title: "Referral Code",
      dataIndex: "referralCode",
      key: "referralCode",
      render: (text: string) => text || "-",
      className: "custom_table_td",
    },
    {
      title: "Contact Name",
      dataIndex: "userName",
      key: "userName",
      render: (_: any, record: User) => {
        const fullName = `${record.firstName || ""} ${
          record.lastName || ""
        }`.trim();
        return fullName || "-";
      },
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
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
      render: (text: string) => text || "-",
      className: "custom_table_td",
    },
    {
      title: "Date Of Birth",
      dataIndex: "dateOfBirth",
      key: "dateOfBirth",
      render: (text: string) => (text ? formatDateToMonthDDYYYY(text) : "-"),
      className: "custom_table_td",
    },
    {
      title: "Total Ref",
      dataIndex: "totalRef",
      key: "totalRef",
      render: (text: string) => text || "-",
      className: "custom_table_td",
    },
    {
      title: "Rank",
      dataIndex: "rank",
      key: "rank",
      render: (text: string) => text || "-",
      className: "custom_table_td",
    },
    {
      title: "Referred By",
      dataIndex: "referredBy",
      key: "referredBy",
      render: (text: string) => text || "-",
      className: "custom_table_td",
    },
    {
      title: "Platform",
      dataIndex: "platform",
      key: "platform",
      render: (text: string) => text || "-",
      className: "custom_table_td",
    },

    {
      title: "Status",
      dataIndex: "isActive", // Use 'isActive' for the status logic
      key: "isActive",
      render: (isActive: boolean, record: User) => (
        <Switch
          checked={isActive} // Directly bind to `isActive`
          onChange={(checked) => onStatusChange(record, checked)}
        />
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: User) => (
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

export default UserTable;
