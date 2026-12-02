import { useAuthStore } from "../../store/authStore";
import { paths } from "../../config/paths";
import {
  Dashboard,
  Products,
  Project,
  Rreturn,
  User,
  Reports,
  Settings,
  Billings,
  Phone,
  Deals,
  Notify,
  Activity,
} from "../../components/common/Icons";

export const useCmsMenus = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/cms`;

  return [
    {
      id: 1,
      label: "Manage Leads",
      children: [
        {
          id: 1,
          icon: Dashboard,
          label: "Overview",
          path: base,
        },
        {
          id: 2,
          icon: Products,
          label: "Leads Information",
          path: `${base}/${paths.leadinfo}`,
        },
        {
          id: 3,
          icon: Project,
          label: "Leads Assignment",
          path: `${base}/${paths.leadassign}`,
        },
      ],
    },
    {
      id: 2,
      label: "Manage Communications",
      children: [
        {
          id: 1,
          icon: Project,
          label: "Follow-up Status",
          path: `${base}/${paths.followup}`,
        },
        {
          id: 2,
          icon: Rreturn,
          label: "Sales Pipeline",
          path: `${base}/${paths.pipeline}`,
        },
        {
          id: 3,
          icon: Deals,
          label: "Deals",
          path: `${base}/${paths.deals}`,
        },
        {
          id: 4,
          icon: Phone,
          label: "Contacts",
          path: `${base}/${paths.contacts}`,
        },
        {
          id: 5,
          icon: User,
          label: "Customers",
          path: `${base}/${paths.crmcustomers}`,
        },
        {
          id: 6,
          icon: Activity,
          label: "Activity Logs",
          path: `${base}/${paths.crmActivityLogs}`,
        },
      ],
    },
    {
      id: 3,
      label: "Sales, Support & Reports",
      children: [
        {
          id: 1,
          icon: Billings,
          label: "Quotations",
          path: `${base}/${paths.crmQuotations}`,
        },
        {
          id: 2,
          icon: Billings,
          label: "Billings",
          path: `${base}/${paths.crmbilling}`,
        },
        {
          id: 3,
          icon: Notify,
          label: "Support Tickets",
          path: `${base}/${paths.crmTickets}`,
        },
        {
          id: 4,
          icon: Reports,
          label: "Reports",
          path: `${base}/${paths.crmreport}`,
        },
        {
          id: 5,
          icon: Settings,
          label: "Settings",
          path: `${base}/${paths.crmsettings}`,
        },
      ],
    },
  ];
};
