import React, { useEffect, useState } from "react";
import { Form, Tabs } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { ViewUserWallet } from "./ViewUserWalletListing";

interface ViewUserProps {
  user: {
    id?: number;
    email?: string;
    roleId?: number;
    name?: string;
    firstName?: string | null;
    lastName?: string | null;
    mobileNumber?: string | null;
    profilePhoto?: string | null;
    address?: string | null;
    isActive?: boolean;
    isRead?: boolean;
    dateOfBirth?: string | null;
    createdAt?: string;
    updatedAt?: string;
    merchantId?: number | null;
  } | null;
}

const ViewUser: React.FC<ViewUserProps> = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { userData } = location.state;

  useEffect(() => {
    document.title = "User Details | Snbla";
  }, []);

  const [wallet, setwallet] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalItems: 0,
    totalPages: 1,
    pageSize: 10,
  });
  function handleStatusChange() {
    throw new Error("Function not implemented.");
  }

  function handleEdit(): void {
    throw new Error("Function not implemented.");
  }

  function handleView(): void {
    throw new Error("Function not implemented.");
  }

  function handleDelete(): void {
    throw new Error("Function not implemented.");
  }

  function handlePageChange(page: number, pageSize: number): void {
    throw new Error("Function not implemented.");
  }

  const renderPersonalDetails = () => (
    <Form
      layout="vertical"
      className="form-wrapper"
      initialValues={{
        firstName: userData?.firstName || "",
        lastName: userData?.lastName || "",
        email: userData?.email || "",
        mobileNumber: userData?.mobileNumber || "",
        dateOfBirth: userData?.dateOfBirth || "",
        name: userData?.name || "",
        address: userData?.address || "",
      }}
    >
      <div className="row mb-4">
        <div className="col-lg-6 col-sm-12">
          <p>
            <strong>First Name:</strong> {userData?.firstName || "N/A"}
          </p>
        </div>

        <div className="col-lg-6 col-sm-12">
          <p>
            <strong>Last Name:</strong> {userData?.lastName || "N/A"}
          </p>
        </div>
      </div>
      <div className="row mb-4">
        <div className="col-lg-6 col-sm-12">
          <p>
            <strong>Email:</strong> {userData?.email || "N/A"}
          </p>
        </div>

        <div className="col-lg-6 col-sm-12">
          <p>
            <strong>Phone Number:</strong> {userData?.mobileNumber || "N/A"}
          </p>
        </div>
      </div>
      <div className="row mb-4">
        <div className="col-lg-6 col-sm-12">
          <p>
            <strong>Name:</strong> {userData?.name || "N/A"}
          </p>
        </div>

        <div className="col-lg-6 col-sm-12">
          <p>
            <strong>Address:</strong> {userData?.address || "N/A"}
          </p>
        </div>
      </div>
      <div className="row mb-4">
        <div className="col-lg-6 col-sm-12">
          <p>
            <strong>DOB:</strong> {userData?.dateOfBirth || "N/A"}
          </p>
        </div>
      </div>
    </Form>
  );

  return (
    <div className="w-full mt-5">
      <div className="d-flex align-items-center mb-6 mt-3">
        <button
          onClick={() => {
            navigate(-1);
          }}
          className="btn textAuthHeading"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <rect
              x="0.4"
              y="0.4"
              width="23.2"
              height="23.2"
              rx="11.6"
              stroke="#474df4"
              strokeWidth="0.8"
            />
            <path
              d="M14 8L10 12L14 16"
              stroke="#474df4"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>{" "}
        </button>
        <h2 className="text-3xl font-bold text-left ms-2">User Details</h2>
      </div>

      <Tabs
        type="card"
        items={[
          {
            label: "Personal Details",
            key: "1",
            children: renderPersonalDetails(),
          },
          {
            label: "Wallets",
            key: "4",
            children: (
              <ViewUserWallet
                wallet={wallet}
                loading={loading}
                pagination={pagination}
                onPageChange={handlePageChange}
              />
            ),
          },
        ]}
      />
    </div>
  );
};

export default ViewUser;
