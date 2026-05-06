import React, { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import WalletTable from "./WalletTable";
import { addVoucherToWallet, getWalletsByMerchantId } from "../../../actions/merchant";
import { useNavigate } from "react-router-dom";
import { Button, Input, Modal } from "antd";

interface WalletsListingProps {
  filters: {
    search: string;
    groupByType: string;
  };
}

const WalletsListing: React.FC<WalletsListingProps> = ({ filters }) => {
  const dispatch: any = useDispatch();
  const { isLoading } = useSelector((state: any) => state.General);
  const navigate = useNavigate();
  const user = useSelector((state: any) => state?.Auth);

  const [wallets, setWallets] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [viewWalletData, setViewWalletData] = useState<any>([]);
  const [walletTransactions, setWalletTransactions] = useState();
  const [newVoucher, setNewVoucher] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); // Add state to manage loading button
  const [isAddVoucherModalVisible, setIsAddVoucherModalVisible] =
    useState(false);
  const [voucherError, setVoucherError] = useState(""); // State for error message
  const [sortField, setSortField] = useState<string>("createdAt"); // Default sort field
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc"); // Default sort order

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalItems: 0,
    totalPages: 1,
    pageSize: 10,
  });

  const merchantId =
    localStorage.getItem("m_Id") || user?.user?.data?.merchant?.id;

  const handleView = (record: any) => {
    // setWalletTransactions(record); // Optionally set the state here if you still need it locally
    // localStorage.setItem("w_id", record?.merchant?.id);
    navigate("/merchant/wallets/transactions", {
      state: { walletData: record },
    }); // Passing data via state
  };

  const fetchWalletsList = useCallback(
    async (page: number, pageSize: number, sort = "createdAt", order = "desc") => {
      setLoading(true);

      const data = { merchantId, page, pageSize, sort, order, ...filters };

      try {
        const response: any = await dispatch(getWalletsByMerchantId(data));

        setWallets(response?.data || []);
        setPagination((prev) => ({
          ...prev,
          currentPage: page,
          totalItems: response?.pagination?.total || 0,
          totalPages: response?.pagination?.totalPages || 1,
          pageSize,
        }));
      } catch (error) {
        console.error("Error fetching wallets:", error);
        setWallets([]);
      } finally {
        setLoading(false);
      }
    },
    [dispatch, merchantId, filters]
  );

  // ✅ Fetch Data on First Render & When Pagination or Sorting Changes
  useEffect(() => {
    fetchWalletsList(pagination.currentPage, pagination.pageSize, sortField, sortOrder);
  }, [pagination.currentPage, pagination.pageSize, sortField, sortOrder, filters]); // ✅ Sort dependencies added

  localStorage.removeItem("m_Id");

  // ✅ Pagination Handler (Fixed)
  const handlePageChange = (page: number, pageSize: number) => {
    setPagination((prev) => ({
      ...prev,
      currentPage: page, // ✅ Ensure currentPage updates correctly
      pageSize,
    }));
  };

  const handleVoucherChange = (e) => {
    const value = e.target.value;

    const isOnlyNumbers = /^[0-9]+$/.test(value);

    const isOnlyLetters = /^[A-Za-z]+$/.test(value);

    if (/^[A-Za-z0-9!@#$%^&*()_+={}[\]:;"'<>,.?/\\|-]{0,6}$/.test(value)) {
      setNewVoucher(value);
      setVoucherError("");
    }

    // ❌ Show error if only numbers
    if (isOnlyNumbers) {
      setVoucherError("Voucher must include both letters and numbers.");
    }
    else if (isOnlyLetters) {
      setVoucherError("Voucher must include both letters and numbers.");
    }
  };

  const handleAddVoucher = () => {
    setIsSubmitting(true);
    if (!newVoucher.trim()) return;

    const data = {
      walletId: viewWalletData?.id,
      merchantId: viewWalletData?.merchantId,
      voucherCode: newVoucher,
    };

    dispatch(
      addVoucherToWallet(data, (response) => {
        setIsSubmitting(false);
        setIsAddVoucherModalVisible(false); // Close modal
        if (response?.success) {
          setWallets((prevWallets) =>
            prevWallets.map((wallet) =>
              wallet?.id === viewWalletData?.id
                ? { ...wallet, voucherCode: newVoucher }
                : wallet
            )
          );

          setNewVoucher(""); // Clear input
          fetchWalletsList(pagination.currentPage, pagination.pageSize); // Refresh the list
        }
      })
    );
  };

  const handleVoucher = (record: any) => {
    setNewVoucher(record?.voucherCode || ""); // Reset input before opening modal
    setViewWalletData(record); // Store the selected wallet
    setIsAddVoucherModalVisible(true); // Open the modal
  };

  const handleSort = (field: string) => {
    const order = sortField === field && sortOrder === "asc" ? "desc" : "asc";

    // Update sorting state
    setSortField(field);
    setSortOrder(order);

    // Fetch sorted data from API
    fetchWalletsList(pagination.currentPage, pagination.pageSize, field, order);
  };

  return (
    <>
      <div className="w-full">
        <div className="relative">
          <WalletTable
            data={wallets}
            loading={loading}
            pagination={pagination}
            onPageChange={handlePageChange}
            onView={handleView}
            onAddVoucher={handleVoucher}
            onSort={handleSort}
          />
        </div>
        <div>
          <Modal
            className="bg-white p-6 w-full max-w-md md:max-w-lg lg:max-w-xl h-[150px] rounded-lg"
            title={
              <span className="text-black font-medium mb-10">Add Voucher Code</span>
            }
            open={isAddVoucherModalVisible}
            onCancel={() => setIsAddVoucherModalVisible(false)}
            footer={false}
          >
            <>
              <Input
                placeholder="Enter voucher code (6 chars max)"
                className="w-full p-3 border rounded-lg"
                value={newVoucher}
                onChange={handleVoucherChange}
                maxLength={6}
                disabled={!!viewWalletData?.voucherCode}
              />
              {/* ✅ Show error message if validation fails */}
              {voucherError && (
                <p className="text-red-500 mt-2">{voucherError}</p>
              )}
              <div className="d-flex pt-4 justify-content-end">
                <Button
                  key="cancel"
                  onClick={() => setIsAddVoucherModalVisible(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                {!viewWalletData?.voucherCode && ( // ✅ Hide button only if
                  <Button
                    key="submit"
                    type="primary"
                    onClick={handleAddVoucher}
                    className="bg-primary"
                    loading={isSubmitting}
                    disabled={!!voucherError || newVoucher.length < 6} // Prevent adding if validation fails
                  >
                    Add Voucher
                  </Button>
                )}
              </div>
            </>
          </Modal>
        </div>
      </div>
    </>
  );
};

export default WalletsListing;

