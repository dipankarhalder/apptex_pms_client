import { useAuthStore } from "../../store/authStore";
import { paths } from "../../config/paths";
import {
  Dashboard,
  User,
  Deals,
  Phone,
  Tasks,
  Teams,
  Notify,
  Assets,
  Configr,
  Clients,
  Reports,
  Products,
  Invoice,
  Settings,
  Companies,
  Activity,
  Schedules,
  Subscription,
} from "../../components/common/Icons";

export const usePmsMenus = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/pms`;

  return [
    {
      id: 5,
      label: "Manage PMS",
      children: [
        {
          id: 0,
          icon: Dashboard,
          label: "Dashboard",
          path: base,
        },
        {
          id: 2,
          icon: Companies,
          label: "Company",
          path: `${base}/${paths.company}`,
        },
        {
          id: 5,
          icon: Products,
          label: "Warehouse",
          path: `${base}/${paths.warehouse}`,
        },
        {
          id: 1,
          icon: Phone,
          label: "Contact",
          path: `${base}/${paths.contacts}`,
        },
        {
          id: 3,
          icon: Deals,
          label: "Deals",
          path: `${base}/${paths.deals}`,
        },
        {
          id: 4,
          icon: Activity,
          label: "Activities",
          path: `${base}/${paths.activities}`,
        },
      ],
    },
    {
      id: 2,
      label: "Projects",
      children: [
        {
          id: 1,
          icon: Tasks,
          label: "Tasks",
          path: `${base}/${paths.tasks}`,
          count: 24,
        },
        {
          id: 3,
          icon: Assets,
          label: "Assets",
          path: `${base}/${paths.assets}`,
          count: 3,
        },
        {
          id: 4,
          icon: Reports,
          label: "Reports",
          path: `${base}/${paths.reports}`,
        },
        {
          id: 5,
          icon: Schedules,
          label: "Schedules",
          path: `${base}/${paths.schedules}`,
        },
        {
          id: 2,
          icon: Teams,
          label: "Teams",
          path: `${base}/${paths.teams}`,
          count: 7,
        },
        {
          id: 6,
          icon: Clients,
          label: "Clients",
          path: `${base}/${paths.clients}`,
          count: 10,
        },
        {
          id: 7,
          icon: Invoice,
          label: "Invoices",
          path: `${base}/${paths.invoices}`,
        },
      ],
    },
    {
      id: 6,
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
          icon: Configr,
          label: "Preferences",
          path: `${base}/${paths.preferences}`,
        },
        {
          id: 3,
          icon: Settings,
          label: "Settings",
          path: `${base}/${paths.settings}`,
        },
        {
          id: 4,
          icon: Subscription,
          label: "Subscription",
          path: `${base}/${paths.subscription}`,
        },
        {
          id: 5,
          icon: User,
          label: "Profile",
          path: `${base}/${paths.profile}`,
        },
      ],
    },
  ];
};
