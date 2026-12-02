import { useAuthStore } from "../../store/authStore";
import { paths } from "../../config/paths";
import {
  Dashboard,
  Products,
  Project,
  Rreturn,
  User,
  Reports,
  Billings,
  Schedules,
} from "../../components/common/Icons";

export const useHrMenus = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/hr`;

  return [
    {
      id: 1,
      label: "Manage Internals",
      children: [
        {
          id: 1,
          icon: Dashboard,
          label: "Overview",
          path: base,
        },
        {
          id: 2,
          icon: Schedules,
          label: "Shift Details",
          path: `${base}/${paths.hrshifting}`,
        },
        {
          id: 3,
          icon: User,
          label: "Holiday Lists",
          path: `${base}/${paths.hrholiday}`,
        },
      ],
    },
    {
      id: 2,
      label: "Manage Processes",
      children: [
        {
          id: 0,
          icon: User,
          label: "Recruitment",
          path: `${base}/${paths.hrRecruitment}`,
        },
        {
          id: 1,
          icon: Products,
          label: "On-boarding Process",
          path: `${base}/${paths.hronboard}`,
        },
        {
          id: 2,
          icon: Project,
          label: "Off-boarding Process",
          path: `${base}/${paths.hroffboard}`,
        },
      ],
    },
    {
      id: 3,
      label: "Manage Employee",
      children: [
        {
          id: 1,
          icon: Project,
          label: "Employee Records",
          path: `${base}/${paths.hremployee}`,
        },
        {
          id: 2,
          icon: Rreturn,
          label: "Attendance Info",
          path: `${base}/${paths.hrattendance}`,
        },
        {
          id: 3,
          icon: User,
          label: "Leaves Info",
          path: `${base}/${paths.hrleaves}`,
        },
        {
          id: 4,
          icon: Reports,
          label: "Performance Reviews",
          path: `${base}/${paths.hrReviews}`,
        },
      ],
    },
    {
      id: 4,
      label: "Manage Salary & Claims",
      children: [
        {
          id: 1,
          icon: Billings,
          label: "Salary Details",
          path: `${base}/${paths.hrsalary}`,
        },
        {
          id: 2,
          icon: Reports,
          label: "Provident Fund",
          path: `${base}/${paths.hrprovident}`,
        },
        {
          id: 3,
          icon: Billings,
          label: "Expense Claims",
          path: `${base}/${paths.hrExpenses}`,
        },
      ],
    },
    {
      id: 5,
      label: "Manage Insurance & Tax",
      children: [
        {
          id: 1,
          icon: Reports,
          label: "Taxes",
          path: `${base}/${paths.hrtax}`,
        },
        {
          id: 2,
          icon: Reports,
          label: "Insurance Records",
          path: `${base}/${paths.hrinsurence}`,
        },
      ],
    },
    {
      id: 6,
      label: "Manage Training",
      children: [
        {
          id: 1,
          icon: Billings,
          label: "Paid Training",
          path: `${base}/${paths.hrtraining}`,
        },
        {
          id: 2,
          icon: Reports,
          label: "Non-Paid Training",
          path: `${base}/${paths.hrnonpaidtraining}`,
        },
      ],
    },
  ];
};
