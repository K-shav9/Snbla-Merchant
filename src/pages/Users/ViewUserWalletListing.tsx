// WalletDetails.tsx
import React, { useEffect, useState } from "react";
import WalletTable from "../Wallets/WalletTable";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { getUserWalletsByUserId } from "../../actions/admin";

interface WalletDetailsProps {
  wallet: any[];
  loading: boolean;
  pagination: any;
  onPageChange: (page: number, pageSize: number) => void;
}

export const ViewUserWallet: React.FC<WalletDetailsProps> = ({
  wallet,
  loading,
  onPageChange,
}) => {
  const navigate = useNavigate();
   const location = useLocation();
   const dispatch: any = useDispatch();
  const [wallets, setWallets] = useState<any>([]);
   const [viewWalletData, setViewWalletData] = useState<any>([]);
   const { userData } = location.state;
   const [pagination, setPagination] = useState({
     currentPage: 1,
     totalItems: 0,
     totalPages: 1,
     pageSize: 10,
   });

  const userId = userData?.id;

   const fetchWalletsList = (page: number, pageSize: number) => {
     const data = { userId, page, pageSize };

     dispatch(getUserWalletsByUserId(data))
       .then((response: any) => {
         setWallets(response?.data || []);
         setPagination((prev) => ({
           ...prev,
           totalItems:
             response?.pagination?.totalItems || response?.wallets?.length || 0,
           totalPages: response?.pagination?.totalPages || 1,
         }));
         // setLoading(false);
       })
       .catch((error: any) => {
         console.error("Error fetching wallets", error);
         setWallets([]);
       });
   };

   useEffect(() => {
     fetchWalletsList(pagination.currentPage, pagination.pageSize);
   }, [pagination.currentPage]);
  
  const handleView = (record: any) => {
    setViewWalletData(record); // Optionally set the state here if you still need it locally
    navigate("/admin/user/Wallet/details", { state: { walletData: record } }); // Passing data via state
  };
  
  return (
    <WalletTable
      data={wallets}
      onView={handleView}
      loading={loading}
      pagination={pagination}
      onPageChange={onPageChange}
    />
  );
};
