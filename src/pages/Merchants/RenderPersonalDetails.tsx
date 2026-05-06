import React from "react";
import userLogo from "../../images/user/userProfile.jpg";
import { useSelector } from "react-redux";

const RenderPersonalDetails = ({ merchantData }: any) => {

  const merchantCreateData = useSelector(
    (state: any) => state?.Merchant?.createMerchantData
  );
  console.log("merchantCreateData", merchantCreateData);
  

    return (
      <div className="bg-white shadow-lg rounded-lg p-6">
        {/* Business Details Section */}
        <h2 className="text-xl font-semibold text-blue-600 mb-4">
          Business Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="flex justify-center sm:justify-start">
            <img
              src={
                merchantData?.merchant?.brandLogo ||
                merchantCreateData?.brandLogo ||
                userLogo
              }
              alt="Business Logo"
              className="w-32 h-32 object-cover"
            />
          </div>
          <div className="space-y-2">
            <p className="text-gray-700">
              <span className="font-medium">Business Name:</span>{" "}
              {merchantData?.merchant?.businessName ||
                merchantCreateData?.businessName ||
                "N/A"}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Business Email:</span>{" "}
              {merchantData?.email || merchantCreateData?.email || "N/A"}
            </p>

            <p className="text-gray-700">
              <span className="font-medium">Business Website:</span>{" "}
              {merchantData?.merchant?.website ||
                merchantCreateData?.website ||
                "N/A"}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Business Address:</span>{" "}
              {merchantData?.merchant?.businessAddress ||
                merchantCreateData?.businessAddress ||
                "N/A"}
            </p>
          </div>
        </div>
        {/* Contact Details Section */}
        <h2 className="text-xl font-semibold text-blue-600 mb-4">
          Contact Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-gray-700">
              <span className="font-medium">First Name:</span>{" "}
              {merchantData?.firstName ||
                merchantCreateData?.firstName ||
                "N/A"}
            </p>
          </div>
          <div>
            <p className="text-gray-700">
              <span className="font-medium">Last Name:</span>{" "}
              {merchantData?.lastName || merchantCreateData?.lastName || "N/A"}
            </p>
          </div>
          <div>
            <p className="text-gray-700">
              <span className="font-medium">Email:</span>{" "}
              {merchantData?.email || merchantCreateData?.email || "N/A"}
            </p>
          </div>

          <div>
            <p className="text-gray-700">
              <span className="font-medium">Phone Number:</span>{" "}
              {merchantData?.mobileNumber ||
                merchantCreateData?.mobileNumber ||
                "N/A"}
            </p>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-lg p-6">
          {/* KYB and Documents Sections in a Row */}
          <div className="flex flex-col sm:flex-row gap-8">
            {/* KYB Section */}
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-blue-600 mb-4">
                KYB Details
              </h2>
              <div className="space-y-3">
                <p className="text-gray-700">
                  <span className="font-medium">
                    Commercial Registration Number:
                  </span>{" "}
                  {merchantData?.merchant?.commercialRegistrationNumber ||
                    merchantCreateData?.commercialRegistrationNumber ||
                    "N/A"}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">IBAN Number:</span>{" "}
                  {merchantData?.merchant?.ibanNumber ||
                    merchantCreateData?.ibanNumber ||
                    "N/A"}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Unified Number:</span>{" "}
                  {merchantData?.merchant?.unifiedNumber ||
                    merchantCreateData?.unifiedNumber ||
                    "N/A"}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">VAT Number:</span>{" "}
                  {merchantData?.merchant?.vatNumber ||
                    merchantCreateData?.vatNumber ||
                    "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}

export default RenderPersonalDetails;