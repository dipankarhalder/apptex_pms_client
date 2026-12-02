import { Notify, User, Configr } from "../../../components/common/Icons";
import { paths } from "../../../config/paths";
import { usePmsNotificationStore } from "../../../store/pms/pmsStores";
import {
  useSystemUserRoleStore,
  useSystemAuditLogStore,
} from "../../../store/system/systemStores";
import {
  buildColumns,
  primaryCol,
  textCol,
  statusCol,
  createNotificationColumns,
} from "../pms/pmsColumns";

const createUserRoleColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("name", "User Name"),
      textCol("role", "Role", true),
      textCol("department", "Department", true),
      textCol("lastLogin", "Last Login"),
      statusCol(),
    ],
    handlers,
  );

const createAuditLogColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("action", "Action"),
      textCol("actor", "User", true),
      textCol("module", "Module", true),
      textCol("targetRecord", "Target Record"),
      statusCol(),
    ],
    handlers,
  );

export const SYSTEM_CONFIG = {
  notifications: {
    path: paths.notifications,
    title: "System Notifications",
    sectionLabel: "Notification",
    itemLabel: "Notification",
    icon: <Notify />,
    searchKey: "title",
    useStore: usePmsNotificationStore,
    dataKey: "items",
    createColumns: createNotificationColumns,
    fields: [
      { name: "title", label: "Notification Title", required: true, fullWidth: true },
      { name: "module", label: "Module", required: true },
      {
        name: "priority",
        label: "Priority",
        type: "select",
        options: [
          { value: "High", label: "High" },
          { value: "Medium", label: "Medium" },
          { value: "Low", label: "Low" },
        ],
      },
      { name: "recipient", label: "Recipient", required: true },
      { name: "createdAt", label: "Timestamp", defaultValue: "2026-02-22 10:00" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Unread", label: "Unread" },
          { value: "Read", label: "Read" },
        ],
      },
    ],
  },
  usersRoles: {
    path: paths.usersRoles,
    title: "Users, Roles & Permissions",
    sectionLabel: "Users & Roles",
    itemLabel: "User Role",
    icon: <User />,
    searchKey: "name",
    useStore: useSystemUserRoleStore,
    dataKey: "items",
    createColumns: createUserRoleColumns,
    fields: [
      { name: "name", label: "Full Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      {
        name: "role",
        label: "Role",
        type: "select",
        options: [
          { value: "Super Admin", label: "Super Admin" },
          { value: "QC & ERP Manager", label: "QC & ERP Manager" },
          { value: "Plant & PMS Lead", label: "Plant & PMS Lead" },
          { value: "CRM Sales Lead", label: "CRM Sales Lead" },
          { value: "Warehouse Supervisor", label: "Warehouse Supervisor" },
          { value: "HR Manager", label: "HR Manager" },
        ],
      },
      { name: "modulesAccess", label: "Module Access", required: true, defaultValue: "All Modules" },
      { name: "department", label: "Department", required: true },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Active", label: "Active" },
          { value: "Inactive", label: "Inactive" },
        ],
      },
    ],
  },
  auditLogs: {
    path: paths.auditLogs,
    title: "System Audit Logs",
    sectionLabel: "Audit Logs",
    itemLabel: "Audit Log",
    icon: <Configr />,
    searchKey: "action",
    useStore: useSystemAuditLogStore,
    dataKey: "items",
    createColumns: createAuditLogColumns,
    fields: [
      { name: "actor", label: "Actor Name", required: true },
      { name: "module", label: "Module", required: true },
      { name: "action", label: "Action", required: true, fullWidth: true },
      { name: "targetRecord", label: "Target Record ID", required: true },
      { name: "ipAddress", label: "IP Address", defaultValue: "10.24.8.14" },
      { name: "timestamp", label: "Timestamp", defaultValue: "2026-02-22 10:30" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Success", label: "Success" },
          { value: "Failed", label: "Failed" },
        ],
      },
    ],
  },
};
