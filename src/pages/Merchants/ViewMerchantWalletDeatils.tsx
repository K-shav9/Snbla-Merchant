import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const ViewMerchantWalletDetails = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Access location data
  const { walletData } = location.state || {}; // Access walletData from location state

  return (
    <div className="w-full mt-5">
      <div className="d-flex align-items-center mb-6 mt-3">
        <button onClick={() => navigate(-1)} className="btn textAuthHeading">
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
        <div></div>
        <h2 className="text-3xl font-bold text-left ms-2">Wallet Details</h2>
      </div>

      <div className="form-wrapper">
        <div className="row mb-4">
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Name:</strong> {walletData?.user?.name || "N/A"}
            </p>
          </div>
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Email:</strong> {walletData?.user?.email || "N/A"}
            </p>
          </div>
        </div>
        <div className="row mb-4">
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Target Amount:</strong>{" "}
              {walletData?.targetAmount || "N/A"}
            </p>
          </div>
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Balance:</strong> {walletData?.balance || "N/A"}
            </p>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Remaining Amount:</strong>{" "}
              {walletData?.remainingAmount || "N/A"}
            </p>
          </div>
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Invested Amount:</strong>{" "}
              {walletData?.investedAmount || "N/A"}
            </p>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Status:</strong> {walletData?.status || "N/A"}
            </p>
          </div>
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Order ID:</strong> {walletData?.orderId || "N/A"}
            </p>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Goal Status:</strong>{" "}
              {walletData?.isGoalCompleted ? "Completed" : "Not Completed"}
            </p>
          </div>
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Created At:</strong>{" "}
              {new Date(walletData?.createdAt).toLocaleString() || "N/A"}
            </p>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Merchant:</strong>{" "}
              {walletData?.merchants?.businessName || "N/A"}
            </p>
          </div>
          <div className="col-lg-6 col-sm-12">
            <p>
              <strong>Description:</strong>{" "}
              {walletData?.merchants?.description || "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewMerchantWalletDetails;
