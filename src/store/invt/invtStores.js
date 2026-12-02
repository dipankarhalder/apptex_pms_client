import { createCollectionStore } from "../createCollectionStore";
import transfersData from "../../db/invt/transfers.json";
import alertsData from "../../db/invt/alerts.json";
import grnData from "../../db/invt/grn.json";
import dispatchData from "../../db/invt/dispatch.json";
import auditsData from "../../db/invt/audits.json";

export const useInvtTransferStore = createCollectionStore(
  "invtTransfersData",
  transfersData,
  "XFR",
);
export const useInvtAlertStore = createCollectionStore(
  "invtAlertsData",
  alertsData,
  "ALT",
);
export const useInvtGrnStore = createCollectionStore(
  "invtGrnData",
  grnData,
  "GRN",
);
export const useInvtDispatchStore = createCollectionStore(
  "invtDispatchData",
  dispatchData,
  "DSP",
);
export const useInvtAuditStore = createCollectionStore(
  "invtAuditData",
  auditsData,
  "AUD",
);
