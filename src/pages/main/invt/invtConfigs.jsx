import {
  Tracking,
  Notify,
  Rreturn,
  Products,
  Tasks,
} from "../../../components/common/Icons";
import { paths } from "../../../config/paths";
import { usePmsTrackingStore } from "../../../store/pms/pmsStores";
import {
  useInvtTransferStore,
  useInvtAlertStore,
  useInvtGrnStore,
  useInvtDispatchStore,
  useInvtAuditStore,
} from "../../../store/invt/invtStores";
import {
  buildColumns,
  primaryCol,
  textCol,
  dateCol,
  statusCol,
  createTrackingColumns,
} from "../pms/pmsColumns";

const createGrnColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("grnNumber", "GRN #"),
      textCol("poNumber", "PO #", true),
      textCol("productName", "Product"),
      textCol("receivedQuantity", "Received Qty"),
      textCol("warehouse", "Warehouse"),
      statusCol(),
    ],
    handlers,
  );

const createDispatchColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("challanNumber", "Challan #"),
      textCol("soNumber", "SO #", true),
      textCol("customerName", "Customer", true),
      textCol("dispatchedQty", "Qty"),
      dateCol("dispatchDate", "Date"),
      statusCol(),
    ],
    handlers,
  );

const createTransferColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("transferCode", "Transfer #"),
      textCol("productName", "Product", true),
      textCol("quantity", "Quantity"),
      textCol("fromWarehouse", "From Hub"),
      textCol("toWarehouse", "To Hub"),
      statusCol(),
    ],
    handlers,
  );

const createAlertColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("productName", "Product"),
      textCol("productCode", "Code", true),
      textCol("currentStock", "Stock"),
      textCol("reorderLevel", "Reorder"),
      textCol("severity", "Severity", true),
      statusCol(),
    ],
    handlers,
  );

const createAuditColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("auditCode", "Audit #"),
      textCol("warehouse", "Warehouse", true),
      textCol("productName", "Product", true),
      textCol("variance", "Variance"),
      dateCol("auditDate", "Date"),
      statusCol(),
    ],
    handlers,
  );

export const INVT_CONFIG = {
  grn: {
    path: paths.grn,
    title: "Goods Receipt Notes (GRN — Inbound)",
    sectionLabel: "GRN Inbound",
    itemLabel: "GRN",
    icon: <Products />,
    searchKey: "grnNumber",
    useStore: useInvtGrnStore,
    dataKey: "items",
    createColumns: createGrnColumns,
    fields: [
      { name: "grnNumber", label: "GRN Number", required: true },
      { name: "poNumber", label: "Linked PO #", required: true },
      { name: "supplierName", label: "Supplier Name", required: true },
      { name: "productName", label: "Product Name", required: true },
      { name: "receivedQuantity", label: "Received Quantity", required: true },
      { name: "warehouse", label: "Warehouse", required: true },
      { name: "zone", label: "Zone", defaultValue: "Inbound" },
      { name: "receivedDate", label: "Received Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Pending QC", label: "Pending QC" },
          { value: "Verified", label: "Verified" },
        ],
      },
    ],
  },
  dispatch: {
    path: paths.dispatch,
    title: "Outbound Dispatch & Challans",
    sectionLabel: "Outbound Dispatch",
    itemLabel: "Dispatch Challan",
    icon: <Tracking />,
    searchKey: "challanNumber",
    useStore: useInvtDispatchStore,
    dataKey: "items",
    createColumns: createDispatchColumns,
    fields: [
      { name: "challanNumber", label: "Challan Number", required: true },
      { name: "soNumber", label: "Linked SO #", required: true },
      { name: "customerName", label: "Customer Name", required: true },
      { name: "productName", label: "Product Name", required: true },
      { name: "dispatchedQty", label: "Dispatched Quantity", required: true },
      { name: "warehouse", label: "Warehouse", required: true },
      { name: "vehicleNumber", label: "Vehicle #", required: true },
      { name: "dispatchDate", label: "Dispatch Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Loading", label: "Loading" },
          { value: "Dispatched", label: "Dispatched" },
          { value: "Delivered", label: "Delivered" },
        ],
      },
    ],
  },
  trackings: {
    path: paths.trackings,
    title: "Shipment Trackings",
    sectionLabel: "Trackings",
    itemLabel: "Shipment",
    icon: <Tracking />,
    searchKey: "trackingCode",
    useStore: usePmsTrackingStore,
    dataKey: "items",
    createColumns: createTrackingColumns,
    fields: [
      { name: "trackingCode", label: "Tracking Code", required: true },
      { name: "productName", label: "Product Name", required: true },
      { name: "quantity", label: "Quantity", required: true },
      { name: "origin", label: "Origin", required: true },
      { name: "destination", label: "Destination", required: true },
      { name: "carrier", label: "Carrier", required: true },
      { name: "eta", label: "ETA", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Dispatched", label: "Dispatched" },
          { value: "In Transit", label: "In Transit" },
          { value: "Delivered", label: "Delivered" },
          { value: "Delayed", label: "Delayed" },
        ],
      },
    ],
  },
  transfers: {
    path: paths.transfers,
    title: "Inter-Warehouse Stock Transfers",
    sectionLabel: "Stock Transfers",
    itemLabel: "Transfer",
    icon: <Rreturn />,
    searchKey: "transferCode",
    useStore: useInvtTransferStore,
    dataKey: "items",
    createColumns: createTransferColumns,
    fields: [
      { name: "transferCode", label: "Transfer Code", required: true },
      { name: "productName", label: "Product Name", required: true },
      { name: "quantity", label: "Quantity", required: true },
      { name: "fromWarehouse", label: "From Warehouse", required: true },
      { name: "toWarehouse", label: "To Warehouse", required: true },
      { name: "requestedBy", label: "Requested By", required: true },
      { name: "transferDate", label: "Transfer Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Pending", label: "Pending" },
          { value: "In Transit", label: "In Transit" },
          { value: "Completed", label: "Completed" },
        ],
      },
    ],
  },
  alerts: {
    path: paths.reorderAlerts,
    title: "Low-Stock & Reorder Alerts",
    sectionLabel: "Reorder Alerts",
    itemLabel: "Alert",
    icon: <Notify />,
    searchKey: "productName",
    useStore: useInvtAlertStore,
    dataKey: "items",
    createColumns: createAlertColumns,
    fields: [
      { name: "productCode", label: "Product Code", required: true },
      { name: "productName", label: "Product Name", required: true },
      { name: "currentStock", label: "Current Stock", type: "number", required: true },
      { name: "reorderLevel", label: "Reorder Level", type: "number", required: true },
      { name: "unit", label: "Unit", defaultValue: "Ton" },
      { name: "warehouse", label: "Warehouse", required: true },
      {
        name: "severity",
        label: "Severity",
        type: "select",
        options: [
          { value: "High", label: "High" },
          { value: "Medium", label: "Medium" },
          { value: "Low", label: "Low" },
        ],
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Open", label: "Open" },
          { value: "Acknowledged", label: "Acknowledged" },
          { value: "Resolved", label: "Resolved" },
        ],
      },
    ],
  },
  audits: {
    path: paths.stockAudits,
    title: "Physical Stock Audits & Cycle Counts",
    sectionLabel: "Stock Audits",
    itemLabel: "Stock Audit",
    icon: <Tasks />,
    searchKey: "auditCode",
    useStore: useInvtAuditStore,
    dataKey: "items",
    createColumns: createAuditColumns,
    fields: [
      { name: "auditCode", label: "Audit Code", required: true },
      { name: "warehouse", label: "Warehouse", required: true },
      { name: "zone", label: "Zone", required: true },
      { name: "productName", label: "Product Name", required: true },
      { name: "systemQty", label: "System Qty", type: "number", required: true },
      { name: "physicalQty", label: "Physical Qty", type: "number", required: true },
      { name: "variance", label: "Variance", defaultValue: "0 Ton" },
      { name: "auditedBy", label: "Audited By", required: true },
      { name: "auditDate", label: "Audit Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Pending", label: "Pending" },
          { value: "Matched", label: "Matched" },
          { value: "Reconciled", label: "Reconciled" },
        ],
      },
    ],
  },
};
