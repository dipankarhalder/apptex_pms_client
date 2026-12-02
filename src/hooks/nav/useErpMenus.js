import { useAuthStore } from "../../store/authStore";
import { paths } from "../../config/paths";
import {
  Dashboard,
  Products,
  Vendors,
  Teams,
  Invoice,
  Deals,
  Billings,
  Check,
  Settings,
} from "../../components/common/Icons";

export const useErpMenus = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/erp`;

  return [
    {
      id: 1,
      label: "Manage ERP",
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
      label: "Procurement & Orders",
      children: [
        {
          id: 1,
          icon: Vendors,
          label: "Vendors",
          path: `${base}/${paths.vendors}`,
        },
        {
          id: 2,
          icon: Teams,
          label: "Suppliers",
          path: `${base}/${paths.suppliers}`,
        },
        {
          id: 3,
          icon: Invoice,
          label: "Purchase Orders",
          path: `${base}/${paths.purchaseOrders}`,
        },
        {
          id: 4,
          icon: Deals,
          label: "Sales Orders",
          path: `${base}/${paths.salesOrders}`,
        },
      ],
    },
    {
      id: 3,
      label: "Production & Quality",
      children: [
        {
          id: 1,
          icon: Products,
          label: "Production / BOM",
          path: `${base}/${paths.production}`,
        },
        {
          id: 2,
          icon: Check,
          label: "Quality Control",
          path: `${base}/${paths.qualityControl}`,
        },
        {
          id: 3,
          icon: Settings,
          label: "Asset Maintenance",
          path: `${base}/${paths.maintenance}`,
        },
      ],
    },
    {
      id: 4,
      label: "Finance & Masters",
      children: [
        {
          id: 1,
          icon: Billings,
          label: "Settlements",
          path: `${base}/${paths.settlements}`,
        },
        {
          id: 2,
          icon: Billings,
          label: "Finance & Ledger",
          path: `${base}/${paths.ledger}`,
        },
        {
          id: 3,
          icon: Products,
          label: "Status",
          path: `${base}/${paths.status}`,
        },
      ],
    },
  ];
};
