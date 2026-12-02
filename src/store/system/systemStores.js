import { createCollectionStore } from "../createCollectionStore";
import usersRolesData from "../../db/system/usersRoles.json";
import auditLogsData from "../../db/system/auditLogs.json";

export const useSystemUserRoleStore = createCollectionStore(
  "systemUsersRolesData",
  usersRolesData,
  "USR",
);
export const useSystemAuditLogStore = createCollectionStore(
  "systemAuditLogsData",
  auditLogsData,
  "ALOG",
);
