import { useAuthStore } from "../../store/authStore";
import { paths } from "../../config/paths";
import {
  Dashboard,
  Tasks,
  Teams,
  Assets,
  Clients,
  Reports,
  Invoice,
  Companies,
  Activity,
  Schedules,
  Project,
  Timesheets,
  CircleTick,
  Notify,
  Folder,
} from "../../components/common/Icons";

export const usePmsMenus = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/pms`;

  return [
    {
      id: 1,
      label: "Manage PMS",
      children: [
        {
          id: 1,
          icon: Dashboard,
          label: "Overview",
          path: base,
        },
        {
          id: 2,
          icon: Companies,
          label: "Company",
          path: `${base}/${paths.company}`,
        },
        {
          id: 3,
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
          id: 0,
          icon: Project,
          label: "Projects",
          path: `${base}/${paths.projectsList}`,
        },
        {
          id: 1,
          icon: Tasks,
          label: "Tasks",
          path: `${base}/${paths.tasks}`,
          count: 24,
        },
        {
          id: 2,
          icon: CircleTick,
          label: "Milestones",
          path: `${base}/${paths.milestones}`,
        },
        {
          id: 3,
          icon: Schedules,
          label: "Schedules",
          path: `${base}/${paths.schedules}`,
        },
        {
          id: 4,
          icon: Timesheets,
          label: "Timesheets",
          path: `${base}/${paths.timesheets}`,
        },
        {
          id: 5,
          icon: Notify,
          label: "Risks & Issues",
          path: `${base}/${paths.risks}`,
        },
        {
          id: 6,
          icon: Folder,
          label: "Documents",
          path: `${base}/${paths.documents}`,
        },
        {
          id: 7,
          icon: Assets,
          label: "Assets",
          path: `${base}/${paths.assets}`,
          count: 3,
        },
        {
          id: 8,
          icon: Teams,
          label: "Teams",
          path: `${base}/${paths.teams}`,
          count: 7,
        },
        {
          id: 9,
          icon: Clients,
          label: "Clients",
          path: `${base}/${paths.clients}`,
          count: 10,
        },
        {
          id: 10,
          icon: Invoice,
          label: "Invoices",
          path: `${base}/${paths.invoices}`,
        },
        {
          id: 11,
          icon: Reports,
          label: "Reports",
          path: `${base}/${paths.reports}`,
        },
      ],
    },
  ];
};
