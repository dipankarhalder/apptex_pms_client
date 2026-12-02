import { useAuthStore } from "../../store/authStore";
import { Dashboard, Anasysis } from "../../components/common/Icons";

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
          label: "Invt Dashboard",
          path: base,
        },
        {
          id: 2,
          icon: Anasysis,
          label: "Invt Analytics",
          path: `${base}/analytics`,
        },
      ],
    },
  ];
};
