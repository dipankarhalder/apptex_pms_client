import { useAuthStore } from "../../store/authStore";
import { paths } from "../../config/paths";
import {
  Dashboard,
  Anasysis,
  Products,
  Rreturn,
  Vendors,
  Teams,
  Tracking,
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
          label: "ERP Dashboard",
          path: base,
        },
        {
          id: 2,
          icon: Anasysis,
          label: "ERP Analytics",
          path: `${base}/analytics`,
        },
      ],
    },
    {
      id: 2,
      label: "Products",
      children: [
        {
          id: 1,
          icon: Products,
          label: "Products",
          path: `${base}/${paths.products}`,
        },
        {
          id: 2,
          icon: Rreturn,
          label: "Returns",
          path: `${base}/${paths.return}`,
        },
        {
          id: 3,
          icon: Vendors,
          label: "Vendors",
          path: `${base}/${paths.vendors}`,
        },
        {
          id: 4,
          icon: Teams,
          label: "Suppliers",
          path: `${base}/${paths.suppliers}`,
        },
        {
          id: 5,
          icon: Tracking,
          label: "Trackings",
          path: `${base}/${paths.trackings}`,
        },
        {
          id: 6,
          icon: Products,
          label: "Status",
          path: `${base}/${paths.status}`,
        },
      ],
    },
  ];
};
