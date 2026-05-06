// import { AddTask } from '@components/ToDo/AddTask';
import { DefaultLayout } from '../layouts';
import { Navigate } from 'react-router-dom';
import React from 'react';
import Dashboard from '../pages/Dashboard/Dashboard';
import Wallet from '../pages/Wallets/Wallet';
import Transaction from '../pages/Transactions/Transaction';
import Setting from '../pages/Settings/Setting';
import Referral from '../pages/Referrals/Referral';
import { Updateusename } from '../pages/Acount/Updateusename';
import UserList from '../pages/Users/UserList';
import MerchantList from '../pages/Merchants/MerchantList';
import { Updateaccountdetails } from '../pages/Acount/Updateaccountdetails';
import CreateMerchant from '../pages/Merchants/CreateMerchant';
import ViewMerchant from '../pages/Merchants/ViewMerchant';
import ViewUser from '../pages/Users/ViewUser';
import EditUser from '../pages/Users/EditUser';
import EditMerchant from '../pages/Merchants/EditMerchant';
import AddMerchantPackage from '../pages/Merchants/AddMerchantPackage';
import AddMerchantOffer from '../pages/Merchants/AddMerchantOffer';
import ViewWalletDetails from '../pages/Wallets/ViewWalletDetails';
import ViewUserWalletDetail from '../pages/Users/ViewUserWalletDetail';
import ViewMerchantWalletDetails from '../pages/Merchants/ViewMerchantWalletDeatils';

export const GlobalAdminRoutes = [
  {
    path: "/",
    exact: true,
    layout: DefaultLayout,
    component: () => <Navigate to="/dashboard" replace />,
  },
  {
    path: "/admin/dashboard",
    exact: true,
    layout: DefaultLayout,
    component: Dashboard,
  },
  {
    path: "/admin/wallets",
    exact: true,
    layout: DefaultLayout,
    component: Wallet,
  },
  {
    path: "/admin/transactions",
    exact: true,
    layout: DefaultLayout,
    component: Transaction,
  },
  {
    path: "/admin/referrals",
    exact: true,
    layout: DefaultLayout,
    component: Referral,
  },
  {
    path: "/admin/settings",
    exact: true,
    layout: DefaultLayout,
    component: Setting,
  },
  {
    path: "/admin/users",
    exact: true,
    layout: DefaultLayout,
    component: UserList,
  },
  {
    path: "/admin/user/details",
    exact: true,
    layout: DefaultLayout,
    component: ViewUser,
  },
  {
    path: "/admin/user/edit",
    exact: true,
    layout: DefaultLayout,
    component: EditUser,
  },
  {
    path: "/admin/merchants",
    exact: true,
    layout: DefaultLayout,
    component: MerchantList,
  },
  {
    path: "/admin/merchant/create",
    exact: true,
    layout: DefaultLayout,
    component: CreateMerchant,
  },
  {
    path: "/admin/merchant/details",
    exact: true,
    layout: DefaultLayout,
    component: ViewMerchant,
  },
  // {
  //   path: "/admin/merchant/add-offer",
  //   exact: true,
  //   layout: DefaultLayout,
  //   component: AddOffer,
  // },
  {
    path: "/admin/merchant/edit",
    exact: true,
    layout: DefaultLayout,
    component: EditMerchant,
  },
  {
    path: "/admin/account/change-password",
    exact: true,
    layout: DefaultLayout,
    component: Updateusename,
  },
  {
    path: "/admin/account/profile",
    exact: true,
    layout: DefaultLayout,
    component: Updateaccountdetails,
  },
  {
    path: "/admin/merchant/add-package",
    exact: true,
    layout: DefaultLayout,
    component: AddMerchantPackage,
  },
  {
    path: "/admin/merchant/add-offer",
    exact: true,
    layout: DefaultLayout,
    component: AddMerchantOffer,
  },
  {
    path: "/admin/wallet/details",
    exact: true,
    layout: DefaultLayout,
    component: ViewWalletDetails,
  },
  {
    path: "/admin/user/wallet/details",
    exact: true,
    layout: DefaultLayout,
    component: ViewUserWalletDetail,
  },
  {
    path: "/admin/merchant/wallet/details",
    exact: true,
    layout: DefaultLayout,
    component: ViewMerchantWalletDetails,
  },
];
