import React from "react";
import {
  WalletIcon,
  ReferralIcon,
  AccountIcon,
  TransactionIcon,
  RefferalsIcon,
  SettingsIcon,
  WalletIconUser,
  PlanIcon,
  MerchantDashboardIcon,
  PackageIcon,
  TransactionsIcon
} from "../icons/icons";
import setup from "../images/icon/Isolation_Mode.svg";
import Referrals from "../images/icon/My Referrals.svg";
import Social from "../images/icon/socialmedia.svg";
import Network from "../images/icon/ReferUS Network.svg";
import account from "../images/icon/Account.svg";
import help from "../images/icon/help.svg";
import Sms from "../images/icon/Sms.svg"

// ******* for business admin **************** //
export const sidebarMenuList = [
  {
    id: 1,
    roleId: [1],
    name: "Manage Merchants",
    path: "/admin/merchants",
    icon: ReferralIcon(),
  },
  {
    id: 2,
    roleId: [1],
    name: "Manage Users",
    path: "/admin/users",
    icon: AccountIcon(),
  },
  // {
  //   id: 3,
  //   roleId: [1],
  //   name: "Transactions",
  //   path: "/admin/transactions",
  //   icon: TransactionsIcon(),
  // },
  {
    id: 3,
    roleId: [1],
    name: "Wallets",
    path: "/admin/wallets",
    icon: WalletIcon(),
  },
];

// ******* for admin **************** //
export const sidebarMenuListForMerchant = (
  t: (key: string) => string,
  language: string
) => {
  return [
    // {
    //   id: 1,
    //   roleId: [2],
    //   name: t("SIDE_BAR.DASHBOARD"),
    //   path: "/merchant/dashboard",
    //   icon: (isActive) => <MerchantDashboardIcon isActive={isActive} />,
    // },
    {
      id: 2,
      roleId: [2],
      name: t("SIDE_BAR.WALLETS"),
      path: "/merchant/wallets",
      icon: (isActive) => <WalletIconUser isActive={isActive} />,
    },
    {
      id: 3,
      roleId: [2],
      name: t("SIDE_BAR.TRANSACTIONS"),
      path: "/merchant/transactions",
      icon: (isActive) => <TransactionIcon isActive={isActive} />,
    },
    // {
    //   id: 4,
    //   roleId: [2],
    //   name: t("SIDE_BAR.OFFERS"),
    //   path: "/merchant/offers",
    //   icon: (isActive) => <PlanIcon isActive={isActive} />,
    // },
    // {
    //   id: 5,
    //   roleId: [2],
    //   name: t("SIDE_BAR.PACKAGES"),
    //   path: "/merchant/packages",
    //   icon: (isActive) => <PackageIcon isActive={isActive} />,
    // },
    {
      id: 6,
      roleId: [2],
      // name: t("SIDE_BAR.PACKAGES"),
      name: t("SIDE_BAR.OFFERS_PACKAGES"),
      path: "/merchant/offer-pack",
      icon: (isActive) => <PackageIcon isActive={isActive} />,
    },
  ];
};


// export const generalMenuListForMerchant = [
//   {
//     id: 1,
//     roleId: [2],
//     name: "Referrals",
//     path: "/merchant/referrals",
//     icon: (isActive) => <RefferalsIcon isActive={isActive} />,
//   },
//   {
//     id: 2,
//     roleId: [2],
//     name: "Setttings",
//     path: "/merchant/settings",
//     icon: (isActive) => <SettingsIcon isActive={isActive} />,
//   },
// ];

export const generalMenuListForMerchant = (
  t: (key: string) => string,
  language: string
) => {
  return [
    // {
    //   id: 1,
    //   roleId: [2],
    //   name: t("SIDE_BAR.REFERRALS"),
    //   path: "/merchant/referrals",
    //   icon: (isActive) => <RefferalsIcon isActive={isActive} />,
    // },
    {
      id: 2,
      roleId: [2],
      name: t("SIDE_BAR.SETTINGS"),
      path: "/merchant/settings",
      icon: (isActive) => <SettingsIcon isActive={isActive} />,
    },
  ];
};

export const dashboardItemList = [
  {
    id: 2,
    role: [2, 3],
    name: 'My Referrals',
    path: '/my-referrals',
    icon: Referrals
  },
  {
    id: 7,
    role: [2, 3],
    name: 'SNBLA Network',
    path: '/SNBLA-network',
    icon: Network
  },
  {
    id: 8,
    role: [2, 3],
    name: 'Social Media',
    path: '/social-media',
    icon: Social
  },
  {
    id: 9,
    role: [2],
    name: 'Promotional Page',
    path: '/businessLink',
    icon: setup
  },
  {
    id: 10,
    role: [2, 3],
    name: 'Account',
    path: '/account',
    icon: account
  },
  {
    id: 11,
    role: [2],
    name: 'Setup',
    path: '/setup',
    icon: setup
  },
  {
    id: 12,
    role: [2, 3],
    name: 'Help',
    path: '/help',
    icon: help
  },
];

// ******* Super admin dashboard list ************* //
export const superAdminDashboardItemList = [
  {
    id: 3,
    role: [1],
    name: 'SNBLA Network',
    path: '/super-admin/SNBLA-network',
    icon: Network
  },
  {
    id: 4,
    role: [1],
    name: 'Contact Us',
    path: '/super-admin/contact-us',
    icon: help
  },
  {
    id: 5,
    role: [1],
    name: 'SMS',
    path: '/super-admin/sms',
    icon: Sms
  },
  {
    id: 7,
    role: [1],
    name: 'My Referrals',
    path: '/super-admin/my-referrals',
    icon: Referrals
  },
]
