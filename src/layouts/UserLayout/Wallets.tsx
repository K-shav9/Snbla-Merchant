import React, { useEffect, useState } from "react";
import Card from "./Common/Card";
import Button from "../common-components/buttons/Button";
import cardimg from "../../assets/img/dash-card.png";
import eilago from "../../assets/img/eilago.png";
import WalletsListing from "../../components/AuthMerchant/WalletsListing/WalletsListing";
import { useDispatch, useSelector } from "react-redux";
import { checkuser, getWalletsByUserId, userLogout } from "../../actions/user";
import { Input, Select, Spin } from "antd";
import { groupByTypes } from "../../utils/constants";
import { useTranslation } from "react-i18next";
import { setAccessToken } from "../../auth";
import Papa from "papaparse";
import { useCallback } from "react";

import {
  EyeOutlined,
  EyeInvisibleOutlined,
  CopyOutlined,
} from "@ant-design/icons";
import { updateMerchantKey, WalletCsvDownload } from "../../actions/merchant";

const Wallets = () => {
  useEffect(() => {
    document.title = "Wallets | Snbla";
  }, []);
  const dispatch: any = useDispatch();
  const { t } = useTranslation();
  const [wallets, setWallets] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const user = useSelector((state: any) => state?.Auth);
  const [isKeyLoading, setIsKeyLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [showMerchant, setShowMerchant] = useState(false);
  const [copySecret, setCopySecret] = useState(false);
  const [copyMerchant, setCopyMerchant] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [csvLimit, setCsvLimit] = useState(10); // ✅ Default limit
  const [filters, setFilters] = useState({
    search: "",
    groupByType: ""
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalItems: 0,
    totalPages: 1,
    pageSize: 10,
  });

  const merchantId = user?.user?.data?.merchant?.id;

  useEffect(() => {
    dispatch(
      checkuser((res: any) => {
        if (res?.status === 401) {
          setAccessToken("");
          localStorage.removeItem("token");
          dispatch(
            userLogout(() => {
              window.location.href = "/";
            })
          );
        }
      })
    );

  }, [dispatch]);

  const fetchWalletsList = useCallback(
    (page: number, pageSize: number, filters) => {
      if (user?.user?.data?.roleId !== 2) return;
      setLoading(true);

      const data = { merchantId, page, pageSize, ...filters };

      dispatch(getWalletsByUserId(data))
        .then((response: any) => {
          setWallets(response?.data || []);
          setPagination((prev) => ({
            ...prev,
            totalItems:
              response?.pagination?.totalItems || response?.wallets?.length || 0,
            totalPages: response?.pagination?.totalPages || 1,
          }));
          setLoading(false);
        })
        .catch((error: any) => {
          console.error("Error fetching wallets", error);
          setWallets([]);
          setLoading(false);
        });
    },
    [dispatch, merchantId, user?.user?.data?.roleId] // ✅ Stable dependencies
  );

  useEffect(() => {
    fetchWalletsList(pagination.currentPage, pagination.pageSize, filters);
  }, [pagination.currentPage]); // ✅ Controlled re-renders

  const handlePageChange = (page: number, pageSize: number) => {
    setPagination((prev) => ({ ...prev, currentPage: page, pageSize }));
  };

  const debounce = (func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func(...args), delay);
    };
  };

  const handleSearchChange = debounce((event) => {
    const value = event.target.value;
    setFilters((prev) => ({ ...prev, search: value }));
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  }, 100);


  // const handleClearSearch = () => {
  //   setFilters((prev) => ({ ...prev, search: "" })); // ✅ Reset search filter
  //   setPagination((prevState) => ({
  //     ...prevState,
  //     currentPage: 1, // ✅ Reset to first page
  //   }));
  // };
  const handleClearSearch = () => {
    setTimeout(() => {
      setFilters((prev) => ({ ...prev, search: "" })); // ✅ Reset search filter after a delay
      setPagination((prevState) => ({
        ...prevState,
        currentPage: 1, // ✅ Reset to first page
      }));
    }, 100); // ✅ Delay of 100ms to prevent flickering
  };


  const handleGroupByTypeChange = (value) => {
    setFilters((prev) => ({ ...prev, groupByType: value }));
  };

  const generateSecretKey = () => {
    setIsLoading(true); // Start loading state

    const payload = {};

    dispatch(
      updateMerchantKey(payload, (resp: any) => {
        setIsLoading(false);
        if (resp) {
          dispatch(
            checkuser((res: any) => {
              if (res?.status === 401) {
                localStorage.removeItem("token");
              }
              setIsLoading(false); // Stop loading after checkuser completes
            })
          );
        }
      })
    );
  };

  const secretKey = user?.user?.data?.merchant?.secretKey;
  const merchantKey = user?.user?.data?.merchant?.merchantKey;

  const handleCopy = (text, type) => {
    // Create a temporary textarea element
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);

    // Select and copy the text
    textArea.select();
    document.execCommand("copy");

    // Remove the temporary element
    document.body.removeChild(textArea);

    // Show copied message
    if (type === "secret") {
      setCopySecret(true);
      setTimeout(() => setCopySecret(false), 2000);
    } else {
      setCopyMerchant(true);
      setTimeout(() => setCopyMerchant(false), 2000);
    }
  };

  const handleDownloadCSV = () => {
    setSubmitting(true);

    const params = {
      limit: csvLimit, // Ensure dynamic limit selection
      search: filters.search || "",
    };

    dispatch(WalletCsvDownload(params))
      .then((response: any) => {
        setSubmitting(false);

        if (!response || !response?.data || response?.data?.length === 0) {
          console.error("No data available for CSV export.");
          return;
        }

        // ✅ Ensure numeric values & proper column headers
        const csvData = response?.data?.map((wallet) => {
          console.log("wallet---", wallet)
          const targetAmount = wallet?.targetAmount || 0; // ✅ Defined correctly
          const investedAmount = wallet?.investedAmount || 0;
          const progress =
            targetAmount > 0
              ? ((investedAmount / targetAmount) * 100).toFixed(2)
              : "0"; // ✅ No more undefined error

          // Ensure merchants exist before accessing businessName
          const userEmail = wallet["user.email"];

          return {
            Id: wallet?.id || "",
            "User ID": wallet?.userId || "",
            "Merchant ID": wallet?.merchantId || "",
            "Package": wallet?.goalName || "",
            "Email": userEmail,
            "Goal Amount": Number(targetAmount),
            "Invested Amount": Number(investedAmount),
            "Remaining Amount": wallet?.remainingAmount
              ? Number(wallet?.remainingAmount)
              : 0,
            "Last Invested Date": wallet?.updatedAt || "",
            "Status": wallet?.status || "",
          };
        });

        // ✅ Convert JSON data to CSV format
        const csv = Papa.unparse(csvData, {
          header: true, // Ensures correct column headers
        });

        // ✅ Create & download CSV file
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.href = url;
        link.setAttribute("download", "wallets_data.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((error) => {
        setSubmitting(false);
        console.error("Error downloading CSV:", error);
      });
  };

  const handleLimitChange = (value) => {
    setCsvLimit(value); // ✅ Update selected limit
  };


  return (
    <>
      <div className="mt-8">
        {/* Secret Key Management */}
        <div>
          {!secretKey ? (
            <div className="py-4 flex justify-end items-center gap-4">
              <Button
                type="primary"
                htmlType="submit"
                onClick={generateSecretKey}
                loading={isLoading}
              >
                Generate Secret Key
              </Button>
            </div>
          ) : (
            <div className="mt-8">
              {/* Secret Key Display */}
              <div>
                {isKeyLoading ? (
                  <Spin />
                ) : (
                  <div className="py-4 bg-white border-y border-borderlight flex items-center justify-between gap-4">
                    <div className="bg-gray-100 p-4 rounded-lg text-black w-full flex justify-between items-center">
                      {/* Secret Key Section */}
                      {secretKey && (
                        <div className="flex items-center">
                          <span className="text-lg font-medium">
                            Secret Key:
                          </span>
                          <span className="text-base ml-3 font-semibold text-black">
                            {showSecret
                              ? secretKey
                              : "•".repeat(secretKey?.length - 4) +
                              secretKey?.slice(-4)}
                          </span>
                          <span
                            className="ml-2 cursor-pointer text-gray-500 transition-all duration-300 hover:text-yellow-800 active:text-red-500"
                            onClick={() => setShowSecret(!showSecret)}
                          >
                            {showSecret ? (
                              <EyeInvisibleOutlined className="colorfulIcon" />
                            ) : (
                              <EyeOutlined className="colorfulIcon" />
                            )}
                          </span>
                          {showSecret && (
                            <span
                              className="ml-2 cursor-pointer text-gray-500 hover:text-blue-600 transition-all duration-300"
                              onClick={() => handleCopy(secretKey, "secret")}
                            >
                              <CopyOutlined />
                            </span>
                          )}
                          {copySecret && (
                            <span className="text-green-600 text-sm ml-2">
                              Copied!
                            </span>
                          )}
                        </div>
                      )}

                      {/* Merchant Key Section */}
                      {merchantKey && (
                        <div className="flex items-center">
                          <span className="text-lg font-medium">
                            Merchant Key:
                          </span>
                          <span className="text-base ml-3 font-semibold text-black">
                            {showMerchant
                              ? merchantKey
                              : "•".repeat(merchantKey?.length - 4) +
                              merchantKey?.slice(-4)}
                          </span>
                          <span
                            className="ml-2 cursor-pointer text-gray-500"
                            onClick={() => setShowMerchant(!showMerchant)}
                          >
                            {showMerchant ? (
                              <EyeInvisibleOutlined />
                            ) : (
                              <EyeOutlined />
                            )}
                          </span>
                          {showMerchant && (
                            <span
                              className="ml-2 cursor-pointer text-blue-500 hover:text-blue-600 transition-all duration-300"
                              onClick={() =>
                                handleCopy(merchantKey, "merchant")
                              }
                            >
                              <CopyOutlined />
                            </span>
                          )}
                          {copyMerchant && (
                            <span className="text-green-600 text-sm ml-2">
                              Copied!
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col tab:gap-8 gap-4 mt-6">
        <div className="flex items-center justify-between">
          <h1 className="tab:text-[28px] text-xl font-semibold text-black ">
            {t("WALLETS.ACTIVE_WALLETS")}
          </h1>
          <div className="flex gap-4 items-center">
            {/* ✅ Limit Selector */}
            <Select
              value={csvLimit}
              onChange={handleLimitChange}
              style={{ width: 120 }}
            >
              <Select.Option value={10}>10</Select.Option>
              <Select.Option value={50}>50</Select.Option>
              <Select.Option value={100}>100</Select.Option>
              <Select.Option value={200}>200</Select.Option>
              <Select.Option value={500}>500</Select.Option>
              <Select.Option value={1000}>1000</Select.Option>
            </Select>

            {/* ✅ Download Button */}
            <Button
              className="btn-primary"
              onClick={handleDownloadCSV}
              loading={submitting}
            >
              Download CSV
            </Button>
          </div>
          {/* <Button type="secondary" onClick="">
            New Wallet
          </Button> */}
        </div>
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 tab:mb-1 mb-4">
          <div className="flex flex-wrap items-center justify-between sm:gap-3 gap-2 ">
            {/* <select className="border border-bordercolor rounded-lg px-3 py-2 text-sm text-black sm:w-[150px] w-[130px] h-[40px]">
              <option>{t("WALLETS.FILTERS.ALL")}</option>
            </select> */}
            {/* <button className="border border-bordercolor rounded-lg text-sm w-[40px] h-[40px] flex items-center justify-center ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M8.33333 15H11.6667V13.3333H8.33333V15ZM2.5 5V6.66667H17.5V5H2.5ZM5 10.8333H15V9.16667H5V10.8333Z"
                  fill="#1F242E"
                />
              </svg>
            </button> */}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative sm:w-auto w-full">
              <Input
                placeholder={t("Search by package")}
                className="border border-bordercolor rounded-lg px-4 pl-10 py-2 text-sm h-[40px] w-full transition-all focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                onChange={handleSearchChange}
                value={filters?.search}
                prefix={<i className="fas fa-search text-gray-500"></i>}
              />
              {/* Search Icon */}
              <svg
                className="absolute left-3 top-[10px] text-gray-500 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M13.1291 11.8791H12.4707L12.2374 11.6541C13.0541 10.7041 13.5457 9.47074 13.5457 8.12907C13.5457 5.1374 11.1207 2.7124 8.12907 2.7124C5.1374 2.7124 2.7124 5.1374 2.7124 8.12907C2.7124 11.1207 5.1374 13.5457 8.12907 13.5457C9.47074 13.5457 10.7041 13.0541 11.6541 12.2374L11.8791 12.4707V13.1291L16.0457 17.2874L17.2874 16.0457L13.1291 11.8791ZM8.12907 11.8791C6.05407 11.8791 4.37907 10.2041 4.37907 8.12907C4.37907 6.05407 6.05407 4.37907 8.12907 4.37907C10.2041 4.37907 11.8791 6.05407 11.8791 8.12907C11.8791 10.2041 10.2041 11.8791 8.12907 11.8791Z"
                  fill="#686E7D"
                />
              </svg>

              {/* Clear Search Button (X) */}
              {filters?.search && (
                <svg
                  className="absolute right-3 top-[12px] cursor-pointer text-gray-500 hover:text-red-500 transition-all"
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  onMouseDown={(e) => {
                    e.preventDefault(); // ✅ Prevents input from losing focus
                    handleClearSearch();
                  }}
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>

              )}
            </div>
          </div>

        </div>

        <div className="mb-10">
          <WalletsListing filters={filters} />
        </div>
      </div>
    </>
  );
};

export default Wallets;
