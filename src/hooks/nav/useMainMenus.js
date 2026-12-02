import { useAuthStore } from "../../store/authStore";
import { paths } from "../../config/paths";
import {
  Dashboard,
  Notify,
  Configr,
  Settings,
  Subscription,
  User,
} from "../../components/common/Icons";

export const useAdminMenus = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}`;

  return [
    {
      id: 1,
      label: "Main Menu",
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
      label: "System Options",
      children: [
        {
          id: 1,
          icon: Notify,
          label: "Notification",
          path: `${base}/${paths.notifications}`,
        },
        {
          id: 2,
          icon: User,
          label: "Users & Roles",
          path: `${base}/${paths.usersRoles}`,
        },
        {
          id: 3,
          icon: Configr,
          label: "Audit Logs",
          path: `${base}/${paths.auditLogs}`,
        },
        {
          id: 4,
          icon: Configr,
          label: "Preferences",
          path: `${base}/${paths.preferences}`,
        },
        {
          id: 5,
          icon: Settings,
          label: "Settings",
          path: `${base}/${paths.settings}`,
        },
        {
          id: 6,
          icon: Subscription,
          label: "Subscription",
          path: `${base}/${paths.subscription}`,
        },
        {
          id: 7,
          icon: User,
          label: "Profile",
          path: `${base}/${paths.profile}`,
        },
      ],
    },
  ];
};
