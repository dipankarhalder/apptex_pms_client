import { createCollectionStore } from "../createCollectionStore";
import purchaseOrdersData from "../../db/erp/purchaseOrders.json";
import salesOrdersData from "../../db/erp/salesOrders.json";
import productionData from "../../db/erp/production.json";
import ledgerData from "../../db/erp/ledger.json";
import qcData from "../../db/erp/qualityControl.json";
import settlementsData from "../../db/erp/settlements.json";
import maintenanceData from "../../db/erp/maintenance.json";

export const useErpPurchaseOrderStore = createCollectionStore(
  "erpPurchaseOrdersData",
  purchaseOrdersData,
  "PO",
);
export const useErpSalesOrderStore = createCollectionStore(
  "erpSalesOrdersData",
  salesOrdersData,
  "SO",
);
export const useErpProductionStore = createCollectionStore(
  "erpProductionData",
  productionData,
  "PRD",
);
export const useErpLedgerStore = createCollectionStore(
  "erpLedgerData",
  ledgerData,
  "LED",
);
export const useErpQcStore = createCollectionStore(
  "erpQcData",
  qcData,
  "QC",
);
export const useErpSettlementStore = createCollectionStore(
  "erpSettlementsData",
  settlementsData,
  "PAY",
);
export const useErpMaintenanceStore = createCollectionStore(
  "erpMaintenanceData",
  maintenanceData,
  "MNT",
);
