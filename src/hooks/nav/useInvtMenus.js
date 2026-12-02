import { useAuthStore } from "../../store/authStore";
import { paths } from "../../config/paths";
import {
  Dashboard,
  Products,
  Rreturn,
  Tracking,
  Companies,
  Notify,
  Tasks,
} from "../../components/common/Icons";

export const useInvtMenus = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/invt`;

  return [
    {
      id: 1,
      label: "Manage Inventory",
      children: [
        {
          id: 1,
          icon: Dashboard,
          label: "Overview",
          path: base,
        },
      ],
    },
    {
      id: 2,
      label: "Stock & Storage",
      children: [
        {
          id: 1,
          icon: Products,
          label: "Products",
          path: `${base}/${paths.products}`,
        },
        {
          id: 2,
          icon: Companies,
          label: "Warehouses",
          path: `${base}/${paths.warehouse}`,
        },
        {
          id: 3,
          icon: Products,
          label: "GRN Inbound",
          path: `${base}/${paths.grn}`,
        },
        {
          id: 4,
          icon: Tracking,
          label: "Outbound Dispatch",
          path: `${base}/${paths.dispatch}`,
        },
      ],
    },
    {
      id: 3,
      label: "Movements & Control",
      children: [
        {
          id: 1,
          icon: Tracking,
          label: "Trackings",
          path: `${base}/${paths.trackings}`,
        },
        {
          id: 2,
          icon: Rreturn,
          label: "Stock Transfers",
          path: `${base}/${paths.transfers}`,
        },
        {
          id: 3,
          icon: Rreturn,
          label: "Returns & Waste",
          path: `${base}/${paths.return}`,
        },
        {
          id: 4,
          icon: Notify,
          label: "Reorder Alerts",
          path: `${base}/${paths.reorderAlerts}`,
        },
        {
          id: 5,
          icon: Tasks,
          label: "Stock Audits",
          path: `${base}/${paths.stockAudits}`,
        },
      ],
    },
  ];
};
