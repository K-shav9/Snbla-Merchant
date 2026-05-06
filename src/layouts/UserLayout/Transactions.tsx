import React, { useEffect, useState } from "react";
import Button from "../common-components/buttons/Button";
import avtar from "../../assets/img/Avataaar.png";
import { useDispatch, useSelector } from "react-redux";
import { Select, Spin } from "antd";
import TransactionListing from "../../components/AuthMerchant/Transactions/TransactionListing";
import UserTransactionListing from "../../components/AuthUser/UserTransations/UserTransactionListing";
import { getTransactionsByUserId } from "../../actions/user";
import { useTranslation } from "react-i18next";
import Papa from "papaparse";
import { TransactionCsvDownload } from "../../actions/merchant";

const Transactions = () => {
  const user = useSelector((state: any) => state?.Auth);
  const dispatch: any = useDispatch();
  const { t } = useTranslation();
  const [transactions, setTransactions] = useState<any>([]);
  const [submitting, setSubmitting] = useState(false);
  const [csvLimit, setCsvLimit] = useState(10); // ✅ Default limit
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalItems: 0,
    totalPages: 1,
    pageSize: 10,
  });
  const [filters, setFilters] = useState({
    search: "",
  });

  const userId = user?.user?.data?.id;
  const merchantId = user?.user?.data?.merchant?.id;


  const handlePageChange = (page: number, pageSize: number) => {
    setPagination((prev) => ({ ...prev, currentPage: page, pageSize }));
  };

  const handleLimitChange = (value) => {
    setCsvLimit(value); // ✅ Update selected limit
  };

  const handleDownloadCSV = () => {
    setSubmitting(true);

    const params = {
      merchantId,
      limit: csvLimit, // Ensure dynamic limit selection
      search: filters.search || "",
    };

    dispatch(TransactionCsvDownload(params))
      .then((response: any) => {
        setSubmitting(false);

        if (!response || !response.data || response.data.length === 0) {
          console.error("No data available for CSV export.");
          return;
        }

        // ✅ Ensure numeric values & proper column headers
        const csvData = response?.data?.map((transaction) => {
          // Ensure merchants exist before accessing businessName
          const userName = transaction["user.name"];
          const userEmail = transaction["user.email"];
          const totaAmount =
            (transaction["userPlan.plan.totalAmount"] ||
              transaction?.userPlan?.plan?.totalAmount) ??
            "N/A";

          return {
            Id: transaction?.id || "",
            "Order ID": transaction?.orderId || "",
            "Transaction ID": transaction?.transactionId || "",
            Name: userName,
            Email: userEmail,
            "Total Amount": totaAmount,
            "Reward (%)": transaction?.reward, // ✅ Matches UI calculation
            Status: transaction?.status || "",
            "Payment Date": transaction?.createdAt || "",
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
        link.setAttribute("download", "transaction_data.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((error) => {
        setSubmitting(false);
        console.error("Error downloading CSV:", error);
      });
  };

  useEffect(() => {
    document.title = "Transactions | Snbla";
  }, []);

  return (
    <>
      <div className="flex flex-col tab:gap-8 gap-4">
        <div className="flex items-center justify-between">
          <h1 className="tab:text-[28px] text-xl font-semibold text-black ">
            {t("TRANSACTIONS.HEADING")}
          </h1>
          {/* <Button
            type="primary"
            onClick=""
            className="border border-bordercolor size-[40px] p-0 hover:bg-transparent"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M9.99967 6.66683C10.9163 6.66683 11.6663 5.91683 11.6663 5.00016C11.6663 4.0835 10.9163 3.3335 9.99967 3.3335C9.08301 3.3335 8.33301 4.0835 8.33301 5.00016C8.33301 5.91683 9.08301 6.66683 9.99967 6.66683ZM9.99967 8.3335C9.08301 8.3335 8.33301 9.0835 8.33301 10.0002C8.33301 10.9168 9.08301 11.6668 9.99967 11.6668C10.9163 11.6668 11.6663 10.9168 11.6663 10.0002C11.6663 9.0835 10.9163 8.3335 9.99967 8.3335ZM9.99967 13.3335C9.08301 13.3335 8.33301 14.0835 8.33301 15.0002C8.33301 15.9168 9.08301 16.6668 9.99967 16.6668C10.9163 16.6668 11.6663 15.9168 11.6663 15.0002C11.6663 14.0835 10.9163 13.3335 9.99967 13.3335Z"
                fill="#1F242E"
              />
            </svg>
          </Button> */}
        </div>

        <div className="flex flex-col justify-between md:p-8 p-4 gap-4 tab:mb-8 mb-4 border border-borderlight bg-white rounded-xl">
          <div className="flex items-center justify-between w-full">
            {/* <button className="border border-bordercolor px-3 flex gap-1 font-medium items-center rounded-lg text-sm h-[40px] text-black justify-center hover:bg-transparent hover:text-black  ">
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
              </svg>{" "}
              {t("TRANSACTIONS.ADD_FILTER")}
            </button> */}
            <div></div>
            {/* <Button type="secondary" onClick={() => {
              console.log("test");

            }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M4.16699 17.0832H15.8337V15.4165H4.16699V17.0832ZM15.8337 7.9165H12.5003V2.9165H7.50033V7.9165H4.16699L10.0003 13.7498L15.8337 7.9165Z"
                  fill="white"
                />
              </svg>
              {t("TRANSACTIONS.EXPORT_ALL")}
            </Button> */}
            <div className="flex justify-between items-center mt-3 mb-6">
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
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M4.16699 17.0832H15.8337V15.4165H4.16699V17.0832ZM15.8337 7.9165H12.5003V2.9165H7.50033V7.9165H4.16699L10.0003 13.7498L15.8337 7.9165Z"
                      fill="white"
                    />
                  </svg>
                  Export
                </Button>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <TransactionListing />
          </div>

        </div>
      </div>
    </>
  );
};

export default Transactions;
