import React, { useEffect, useState } from "react";
import { Pagination, Spin } from "antd";
import { useDispatch, useSelector } from "react-redux";
import TransactionTable from "./TransactionTable";
import { getTransactionsByMerchantId } from "../../../actions/merchant";
import riyal from "../../../assets/img/riyal_icon.png";
import { useTranslation } from "react-i18next";
import { formatMoney } from "../../../utils/constants";

const TransactionListing = () => {
  const dispatch: any = useDispatch();
  const { isLoading } = useSelector((state: any) => state.General);
  const { t } = useTranslation();
  const [transactions, setTransactions] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const user = useSelector((state: any) => state?.Auth);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalItems: 0,
    totalPages: 1,
    pageSize: 10,
  });
  const [sortedTransactions, setSortedTransactions] = useState(transactions);
  const [sortField, setSortField] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    setSortedTransactions([...transactions]); // Reset when transactions change
  }, [transactions]);

  const handleSort = (field: string) => {
    const order = sortField === field && sortOrder === "asc" ? "desc" : "asc";

    // Update sorting state
    setSortField(field);
    setSortOrder(order);

    // Fetch sorted data from API
    fetchTransactionsList(pagination.currentPage, pagination.pageSize, field, order);
  };
  const merchantId = user?.user?.data?.merchant?.id;

  const fetchTransactionsList = (page: number, pageSize: number, sort = "createdAt", order = "desc") => {
    setLoading(true);

    const data = { merchantId, page, pageSize, sort, order };

    dispatch(getTransactionsByMerchantId(data))
      .then((response: any) => {
        setTransactions(response?.data || []);
        setPagination((prev) => ({
          ...prev,
          totalItems: response?.pagination?.totalItems || response?.wallets?.length || 0,
          totalPages: response?.pagination?.totalPages || 1,
        }));
        setLoading(false);
      })
      .catch((error: any) => {
        console.error("Error fetching wallets", error);
        setTransactions([]);
        setLoading(false);
      });
  };

  // Fetch data when page changes or sorting changes
  useEffect(() => {
    fetchTransactionsList(pagination.currentPage, pagination.pageSize, sortField, sortOrder);
  }, [pagination.currentPage, sortField, sortOrder]);

  const handlePageChange = (page: number, pageSize: number) => {
    setPagination((prev) => ({ ...prev, currentPage: page, pageSize }));
  };

  return (
    <div className="w-full">
      <div className="relative">
        {/* Loader */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-50 z-10">
            <Spin size="large" />
          </div>
        )}
        <div className="overflow-x-auto w-full">
          <table className="w-full">
            <thead>
              <tr className="">
                <th className="px-6 py-3 font-medium text-xs bg-offwhite">
                  <div className="flex items-center justify-between">
                    Id
                    {/* <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      onClick={() => handleSort("orderId")}
                    >
                      <path
                        d="M13.3337 7.99984L12.3937 7.05984L8.66699 10.7798V2.6665H7.33366V10.7798L3.61366 7.05317L2.66699 7.99984L8.00033 13.3332L13.3337 7.99984Z"
                        fill="#1F242E"
                      />
                    </svg> */}
                  </div>
                </th>
                <th className="px-6 py-3 font-medium text-xs bg-offwhite">
                  <div className="flex items-center justify-between">
                    {t("TRANSACTIONS.TABLE_HEADERS.ORDER_ID")}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      onClick={() => handleSort("orderId")}
                    >
                      <path
                        d="M13.3337 7.99984L12.3937 7.05984L8.66699 10.7798V2.6665H7.33366V10.7798L3.61366 7.05317L2.66699 7.99984L8.00033 13.3332L13.3337 7.99984Z"
                        fill="#1F242E"
                      />
                    </svg>
                  </div>
                </th>
                <th className="px-6 py-3 font-medium text-xs bg-offwhite">
                  <div className="flex items-center justify-between">
                    {t("TRANSACTIONS.TABLE_HEADERS.TRANSACTION_ID")}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      onClick={() => handleSort("transactionId")}
                    >
                      <path
                        d="M13.3337 7.99984L12.3937 7.05984L8.66699 10.7798V2.6665H7.33366V10.7798L3.61366 7.05317L2.66699 7.99984L8.00033 13.3332L13.3337 7.99984Z"
                        fill="#1F242E"
                      />
                    </svg>
                  </div>
                </th>
                <th className="px-6 py-3 font-medium text-xs bg-offwhite">
                  <div className="flex items-center justify-between">
                    {t("TRANSACTIONS.TABLE_HEADERS.BUSINESS_NAME")}
                    {/* <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      onClick={() => handleSort("merchant.businessName")}
                    >
                      <path
                        d="M13.3337 7.99984L12.3937 7.05984L8.66699 10.7798V2.6665H7.33366V10.7798L3.61366 7.05317L2.66699 7.99984L8.00033 13.3332L13.3337 7.99984Z"
                        fill="#1F242E"
                      />
                    </svg> */}
                  </div>
                </th>
                <th className="px-6 py-3 font-medium text-xs bg-offwhite">
                  <div className="flex items-center justify-between">
                    {t("TRANSACTIONS.TABLE_HEADERS.PAYMENT_TYPE")}
                    {/* <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    // onClick={() => handleSort("paymentType")}
                    >
                      <path
                        d="M13.3337 7.99984L12.3937 7.05984L8.66699 10.7798V2.6665H7.33366V10.7798L3.61366 7.05317L2.66699 7.99984L8.00033 13.3332L13.3337 7.99984Z"
                        fill="#1F242E"
                      />
                    </svg> */}
                  </div>
                </th>
                <th className="px-6 py-3 font-medium text-xs bg-offwhite">
                  <div className="flex items-center justify-between">
                    {t("TRANSACTIONS.TABLE_HEADERS.EMAIL")}

                    {/* <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      onClick={() => handleSort("user.email")}
                    >
                      <path
                        d="M13.3337 7.99984L12.3937 7.05984L8.66699 10.7798V2.6665H7.33366V10.7798L3.61366 7.05317L2.66699 7.99984L8.00033 13.3332L13.3337 7.99984Z"
                        fill="#1F242E"
                      />
                    </svg> */}
                  </div>
                </th>
                <th className="px-6 py-3 font-medium text-xs bg-offwhite">
                  <div className="flex items-center justify-between">
                    {t("TRANSACTIONS.TABLE_HEADERS.AMOUNT")}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      onClick={() => handleSort("amount")}
                    >
                      <path
                        d="M13.3337 7.99984L12.3937 7.05984L8.66699 10.7798V2.6665H7.33366V10.7798L3.61366 7.05317L2.66699 7.99984L8.00033 13.3332L13.3337 7.99984Z"
                        fill="#1F242E"
                      />
                    </svg>
                  </div>
                </th>
                <th className="px-6 py-3 font-medium text-xs bg-offwhite">
                  <div className="flex items-center justify-between">
                    {t("TRANSACTIONS.TABLE_HEADERS.STATUS")}
                    {/* <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      onClick={() => handleSort("status")}
                    >
                      <path
                        d="M13.3337 7.99984L12.3937 7.05984L8.66699 10.7798V2.6665H7.33366V10.7798L3.61366 7.05317L2.66699 7.99984L8.00033 13.3332L13.3337 7.99984Z"
                        fill="#1F242E"
                      />
                    </svg> */}
                  </div>
                </th>
                <th className="px-6 py-3 font-medium text-xs bg-offwhite">
                  <div className="flex items-center justify-between">
                    {t("TRANSACTIONS.TABLE_HEADERS.PAYMENT_DATE")}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      onClick={() => handleSort("createdAt")}
                    >
                      <path
                        d="M13.3337 7.99984L12.3937 7.05984L8.66699 10.7798V2.6665H7.33366V10.7798L3.61366 7.05317L2.66699 7.99984L8.00033 13.3332L13.3337 7.99984Z"
                        fill="#1F242E"
                      />
                    </svg>
                  </div>
                </th>
                <th className="px-6 py-3 font-medium text-xs bg-offwhite"></th>
              </tr>
            </thead>
            <tbody>
              {sortedTransactions.length > 0 ? (
                sortedTransactions.map((transaction, index) => (
                  <tr
                    key={index}
                    className="border-tablebordercolor border-b hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 text-sm text-black font-medium">
                      {transaction.id || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-black font-medium">
                      {transaction.orderId || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-black font-medium">
                      {transaction.transactionId || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-black font-medium">
                      {transaction.merchant?.businessName || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-black font-medium">
                      {transaction.paymentType || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-black font-medium">
                      {transaction.user?.email || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-black font-medium">
                      <img
                        src={riyal}
                        alt="SAR"
                        style={{
                          width: "12px",
                          height: "12px",
                          marginLeft: "4px",
                        }}
                      />
                      {formatMoney(transaction.amount)}
                    </td>
                    <td className="px-6 py-4 text-sm text-black font-medium">
                      <span
                        className={`px-2 py-1 rounded text-white font-bold ${transaction.status === "SETTLED"
                          ? "bg-green-500"
                          : transaction.status === "REDIRECT"
                            ? "bg-orange-500"
                            : "bg-red-500"
                          }`}
                      >
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-black font-medium">
                      {new Date(transaction.createdAt).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-4 text-center text-sm text-gray-500"
                  >
                    {t("TRANSACTION_DETAILS.NO_TRANSACTIONS")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex justify-end mt-4">
          {pagination?.totalItems > 10 && (
            <Pagination
              current={pagination.currentPage}
              pageSize={pagination.pageSize}
              total={pagination.totalItems}
              onChange={handlePageChange}
              showSizeChanger={false}
            // pageSizeOptions={["10", "20", "50", "100","200"]}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionListing;
