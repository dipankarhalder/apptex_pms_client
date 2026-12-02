import { createCollectionStore } from "../createCollectionStore";
import ticketsData from "../../db/crm/tickets.json";
import quotationsData from "../../db/crm/quotations.json";
import activityLogsData from "../../db/crm/activityLogs.json";

export const useCrmTicketStore = createCollectionStore(
  "crmTicketsData",
  ticketsData,
  "TKT",
);
export const useCrmQuotationStore = createCollectionStore(
  "crmQuotationsData",
  quotationsData,
  "QT",
);
export const useCrmActivityLogStore = createCollectionStore(
  "crmActivityLogsData",
  activityLogsData,
  "CLOG",
);
