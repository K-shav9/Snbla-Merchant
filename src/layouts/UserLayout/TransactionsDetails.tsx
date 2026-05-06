import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  getWalletsByUserId,
  getWalletTransactionsByUserId,
} from "../../actions/user";
import { useDispatch, useSelector } from "react-redux";
import { Spin } from "antd";
import riyal from "../../assets/img/riyal_icon.png";
import settledIcon from "../../assets/img/Vector.png";
import { useTranslation } from "react-i18next";
import { formatMoney } from "../../utils/constants";

const TransactionsDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch: any = useDispatch();
  const { t } = useTranslation();
  const { walletData } = location.state || {};
  const [transactions, setTransactions] = useState([]);
  const { isLoading } = useSelector((state: any) => state.General);

  const userId = walletData?.userId;
  const walletId = walletData?.id;
  const fetchWalletTransactions = () => {
    const data: any = { userId, walletId };
    dispatch(getWalletTransactionsByUserId(data))
      .then((response: any) => {
        setTransactions(response?.data || []);
      })
      .catch((error: any) => {
        console.error("Error fetching wallets", error);
        setTransactions([]);
      });
  };
  useEffect(() => {
    fetchWalletTransactions();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options: any = { year: "numeric", month: "long", day: "numeric" };
    return date.toLocaleDateString("en-US", options);
  };

  // Function to mask the card number
  const maskCardNumber = (cardNumber) => {
    return `${t("TRANSACTION_DETAILS.VISA")} **** ${cardNumber?.slice(-4)}`;
  };
  return (
    <>
      <div className="flex flex-col tab:gap-8 gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => navigate(-1)}
              className="btn textAuthHeading flex items-center justify-center w-10 h-10 rounded-full border border-[#474df4] hover:bg-[#474df4] hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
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
              </svg>
            </button>
            <h1 className="tab:text-[28px] text-xl font-semibold text-black ">
              {t("TRANSACTION_DETAILS.HEADING")}
            </h1>
          </div>
        </div>
        {isLoading ? (
          <div className="flex justify-center items-center mt-48">
            <Spin />
          </div>
        ) : transactions?.length > 0 ? (
          transactions?.map((data) => (
            <div
              key={data?.id} // Add a key for React to efficiently update the list
              className="bg-white p-6 rounded-2xl border border-borderlight w-full bg-offblack"
            >
              <div className="flex flex-col gap-8">
                <div>
                  <h2 className="text-lg font-semibold text-black mb-3">
                    {/*Determine Heading based on date or status*/}
                    {data?.status === "SETTLED"
                      ? formatDate(data?.createdAt)
                      : formatDate(data?.createdAt)}
                  </h2>
                  <div className="flex sm:items-center justify-between py-4 bg-white border-y border-borderlight sm:flex-row flex-col items-start gap-3">
                    <div className="flex items-start gap-4">
                      <div className="size-10 bg-tablebordercolor  flex items-center justify-center rounded-full">
                        {data?.status === "SETTLED" ? (
                          <img src={settledIcon} alt="settled_icon" />
                        ) : (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              d="M14.59 8L12 10.59L9.41 8L8 9.41L10.59 12L8 14.59L9.41 16L12 13.41L14.59 16L16 14.59L13.41 12L16 9.41L14.59 8ZM12 2C6.47 2 2 6.47 2 12C2 17.53 6.47 22 12 22C17.53 22 22 17.53 22 12C22 6.47 17.53 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z"
                              fill="#686E7D"
                            />
                          </svg>
                        )}
                      </div>
                      <div className="flex gap-1 flex-col">
                        <h3 className="font-medium text-black ">
                          {/* Determine title based on transaction type*/}
                          {data?.userPlan?.frequency} deposit
                          <span
                            className={`ml-2 px-2 py-1 text-xs font-medium rounded 
    ${data?.status === "SETTLED" || data?.status === "OTHERS"
                                ? "text-[#166534] border border-[#BBF7D0] bg-[#DCFCE7]" /* Green */
                                : data?.status === "REDIRECT"
                                  ? "text-[#A27607] border border-[#FEF08A] bg-[#FEFCE8]" /* Yellow */
                                  : "text-[#166534] border border-[#BBF7D0] bg-[#DCFCE7]" /* Default Green */
                              }`}
                          >
                            {data?.status}
                          </span>
                        </h3>
                        <p className="text-xs text-[#9FA5B2]">
                          {maskCardNumber(data?.cardNumber)}
                        </p>
                        <p className="text-xs text-black ">
                          {t("TRANSACTION_DETAILS.REWARD_EARNED")}
                        </p>
                      </div>
                    </div>
                    <div className="sm:text-right text-left flex gap-1 flex-col">
                      <p className="text-lg font-semibold text-black flex items-center">
                        <img
                          src={riyal}
                          alt="riyal_icon"
                          className="ml-1 w-[15px] h-[15px]"
                        />{" "}
                        {formatMoney(data?.amount)}
                      </p>
                      <p className="text-xs text-[#9FA5B2] flex items-center">
                        {/* + */}
                        <img
                          src={riyal}
                          alt="riyal_icon"
                          className="ml-1 w-[10px] h-[10px]"
                        />
                        {/* {data?.amount}.00 */}
                        {formatMoney(data?.amount)}
                      </p>

                      <p className="text-[#3A424D] text-xs text-medium flex items-center gap-1 bg-tablebordercolor border border-borderlight rounded px-2 py-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                        >
                          <path
                            d="M10 3.25H8.91C8.965 3.095 9 2.925 9 2.75C9 1.92 8.33 1.25 7.5 1.25C6.975 1.25 6.52 1.52 6.25 1.925L6 2.26L5.75 1.92C5.48 1.52 5.025 1.25 4.5 1.25C3.67 1.25 3 1.92 3 2.75C3 2.925 3.035 3.095 3.09 3.25H2C1.445 3.25 1.005 3.695 1.005 4.25L1 9.75C1 10.305 1.445 10.75 2 10.75H10C10.555 10.75 11 10.305 11 9.75V4.25C11 3.695 10.555 3.25 10 3.25ZM7.5 2.25C7.775 2.25 8 2.475 8 2.75C8 3.025 7.775 3.25 7.5 3.25C7.225 3.25 7 3.025 7 2.75C7 2.475 7.225 2.25 7.5 2.25ZM4.5 2.25C4.775 2.25 5 2.475 5 2.75C5 3.025 4.775 3.25 4.5 3.25C4.225 3.25 4 3.025 4 2.75C4 2.475 4.225 2.25 4.5 2.25ZM10 9.75H2V8.75H10V9.75ZM10 7.25H2V4.25H4.54L3.5 5.665L4.31 6.25L6 3.95L7.69 6.25L8.5 5.665L7.46 4.25H10V7.25Z"
                            fill="#166534"
                          />
                        </svg>

                        <span className="flex items-center text-[#166534]">
                          <span
                            className="font-bold"
                            style={{ color: "#166534" }}
                          >
                            +
                          </span>
                          <img
                            src={riyal}
                            alt="riyal_icon"
                            className="ml-1 w-[15px] h-[11px] pr-1"
                          />
                          <span className="text-[#166534]">
                            {formatMoney(data?.wallet?.reward)}
                          </span>
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-10">
            <p className="text-lg font-semibold text-gray-500">
              {t("TRANSACTION_DETAILS.NO_TRANSACTIONS")}
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default TransactionsDetails;
