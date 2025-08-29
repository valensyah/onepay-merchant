import { MainSidebarGroup } from "./Sidebar";
import { LegalEntityPICDataType } from "data-design/src/entity/LegalEntityPIC.entity";

export interface SidebarData {
  label: string;
  href?: string;
  logo?: string;
  logoActive?: string;
  code?: string;
  children?: SidebarData[];
  codeFilter?: string;
  mode?: string;
  role?: string[];
  transactionMode?: string[];
}

export const NEW_SIDEBAR_DATA: MainSidebarGroup[] = [
  {
    title: "Main Menu",
    items: [
      {
        label: "Dashboard",
        href: "/main",
        logo: "/icons/icon-gray-home.svg",
        logoActive: "/icons/icon-red-home.svg",
      },
      {
        label: "Transaction",
        href: "/main/transaction",
        logo: "/icons/icon-gray-transaction.svg",
        logoActive: "/icons/icon-red-transaction.svg",
        role: [
          LegalEntityPICDataType.FINANCE,
          LegalEntityPICDataType.BUSINESS,
          "ADMIN",
        ],
      },
      {
        label: "Send Money",
        href: "/main/finance",
        logo: "/icons/finance_send_money.svg",
        logoActive: "/icons/finance_send_money_active.svg",
        mode: "PRODUCTION",
        role: [
          LegalEntityPICDataType.FINANCE,
          LegalEntityPICDataType.BUSINESS,
          "ADMIN",
        ],
      },
      {
        label: "History Balance",
        href: "/main/history-balance",
        logo: "/icons/wallet-search.svg",
        logoActive: "/icons/wallet-search.svg",
        mode: "PRODUCTION",
        role: [
          LegalEntityPICDataType.FINANCE,
          LegalEntityPICDataType.BUSINESS,
          "ADMIN",
        ],
      },
      {
        label: "Payment Link",
        href: "/main/payment-link",
        logo: "/icons/icon-gray-invoice.svg",
        logoActive: "/icons/icon-red-invoice.svg",
        role: [LegalEntityPICDataType.BUSINESS, "ADMIN"],
      },
      {
        label: "Customers",
        href: "/main/customers",
        logo: "/icons/icon-black-customers.svg",
        logoActive: "/icons/icon-red-customers.svg",
        role: [LegalEntityPICDataType.BUSINESS, "ADMIN"],
      },
      {
        label: "Withdrawal",
        href: "/main/withdraw",
        logo: "/icons/icon-send.svg",
        logoActive: "/icons/icon-red-send.svg",
        role: ["ADMIN"],
      },
      // {
      //   label: 'Settlement Report',
      //   href: '/main/settlement-report',
      //   logo: '/icons/icon-gray-wallet.svg',
      //   logoActive: '/icons/icon-red-wallet.svg',
      //   mode: 'PRODUCTION',
      //   role: [LegalEntityPICDataType.FINANCE, "ADMIN"],
      // }
    ],
  },
  {
    title: "Configuration",
    items: [
      {
        label: "Integrations",
        href: "/main/integrations",
        logo: "/icons/icon-gray-integrations.svg",
        logoActive: "/icons/icon-red-integrations.svg",
        role: [LegalEntityPICDataType.TECHNICAL, "ADMIN"],
      },
      {
        label: "Activity Log",
        href: "/main/activity-log",
        logo: "/icons/icon-gray-activity-log.svg",
        logoActive: "/icons/icon-red-activity-log.svg",
        role: [LegalEntityPICDataType.TECHNICAL, "ADMIN"],
      },
      {
        label: "Setting",
        href: "/main/setting",
        logo: "/icons/icon-gray-setting.svg",
        logoActive: "/icons/icon-red-setting.svg",
        children: [
          // {
          //   label: 'Payment Page',
          //   href: '/main/setting/payment-page',
          //   role: [LegalEntityPICDataType.TECHNICAL, "ADMIN"],
          // },
          {
            label: "Auto Withdrawal",
            href: "/main/setting/auto-withdrawal",
            role: ["HIDDEN"],
          },
          // {
          //   label: 'Auto Withdrawal',
          //   href: '/main/setting/auto-withdrawal',
          //   role: [LegalEntityPICDataType.FINANCE, "ADMIN"],
          // },
          {
            label: "Fee Schema",
            href: "/main/setting/fee-schema",
            role: [
              LegalEntityPICDataType.FINANCE,
              LegalEntityPICDataType.BUSINESS,
              "ADMIN",
            ],
          },
          {
            label: "User Management",
            href: "/main/setting/user-management",
            role: ["ADMIN"],
          },
          {
            label: "Change Password",
            href: "/main/setting/change-password",
            role: [
              LegalEntityPICDataType.FINANCE,
              LegalEntityPICDataType.BUSINESS,
              LegalEntityPICDataType.TECHNICAL,
              "ADMIN",
            ],
          },
        ],
      },
    ],
  },
];
