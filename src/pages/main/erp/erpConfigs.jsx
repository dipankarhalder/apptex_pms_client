import {
  Vendors,
  Teams,
  Invoice,
  Deals,
  Products,
  Billings,
  Check,
  Settings,
} from "../../../components/common/Icons";
import { paths } from "../../../config/paths";
import {
  usePmsVendorStore,
  usePmsSupplierStore,
} from "../../../store/pms/pmsStores";
import {
  useErpPurchaseOrderStore,
  useErpSalesOrderStore,
  useErpProductionStore,
  useErpLedgerStore,
  useErpQcStore,
  useErpSettlementStore,
  useErpMaintenanceStore,
} from "../../../store/erp/erpStores";
import {
  buildColumns,
  primaryCol,
  textCol,
  dateCol,
  moneyCol,
  statusCol,
  createVendorColumns,
  createSupplierColumns,
} from "../pms/pmsColumns";

const ACTIVE_STATUS_OPTIONS = [
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

const createPurchaseOrderColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("poNumber", "PO Number"),
      textCol("vendorName", "Vendor", true),
      textCol("material", "Material"),
      moneyCol("totalAmount", "Amount"),
      dateCol("expectedDate", "Expected"),
      statusCol(),
    ],
    handlers,
  );

const createSalesOrderColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("soNumber", "SO Number"),
      textCol("customerName", "Customer", true),
      textCol("product", "Product"),
      moneyCol("orderValue", "Order Value"),
      dateCol("deliveryDate", "Delivery"),
      statusCol(),
    ],
    handlers,
  );

const createProductionColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("batchCode", "Batch Code"),
      textCol("productName", "Product", true),
      textCol("plant", "Plant"),
      textCol("outputQuantity", "Output"),
      dateCol("batchDate", "Batch Date"),
      statusCol(),
    ],
    handlers,
  );

const createQcColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("inspectionCode", "QC ID"),
      textCol("batchCode", "Batch / Lot", true),
      textCol("productName", "Product", true),
      textCol("standard", "Standard"),
      textCol("inspector", "Inspector"),
      statusCol(),
    ],
    handlers,
  );

const createSettlementColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("referenceCode", "Settlement #"),
      textCol("type", "Type", true),
      textCol("partyName", "Party", true),
      moneyCol("amount", "Amount"),
      dateCol("dueDate", "Due Date"),
      statusCol(),
    ],
    handlers,
  );

const createMaintenanceColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("workOrderCode", "Work Order #"),
      textCol("assetName", "Asset", true),
      textCol("plant", "Plant"),
      dateCol("scheduledDate", "Scheduled"),
      moneyCol("estimatedCost", "Est. Cost"),
      statusCol(),
    ],
    handlers,
  );

const createLedgerColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("entryCode", "Entry #"),
      textCol("accountName", "Account", true),
      textCol("category", "Category", true),
      dateCol("entryDate", "Date"),
      moneyCol("amount", "Amount"),
      statusCol(),
    ],
    handlers,
  );

export const ERP_CONFIG = {
  vendors: {
    path: paths.vendors,
    title: "Manage Vendors",
    sectionLabel: "Vendors",
    itemLabel: "Vendor",
    icon: <Vendors />,
    searchKey: "name",
    useStore: usePmsVendorStore,
    dataKey: "items",
    createColumns: createVendorColumns,
    fields: [
      { name: "name", label: "Vendor Name", required: true },
      { name: "code", label: "Vendor Code", required: true },
      { name: "category", label: "Category", required: true },
      { name: "contactPerson", label: "Contact Person", required: true },
      { name: "phone", label: "Phone", required: true },
      { name: "city", label: "City" },
      { name: "rating", label: "Rating", defaultValue: "4.5 / 5" },
      { name: "status", label: "Status", type: "select", options: ACTIVE_STATUS_OPTIONS },
    ],
  },
  suppliers: {
    path: paths.suppliers,
    title: "Manage Suppliers",
    sectionLabel: "Suppliers",
    itemLabel: "Supplier",
    icon: <Teams />,
    searchKey: "name",
    useStore: usePmsSupplierStore,
    dataKey: "items",
    createColumns: createSupplierColumns,
    fields: [
      { name: "name", label: "Supplier Name", required: true },
      { name: "code", label: "Supplier Code", required: true },
      { name: "materialSupplied", label: "Material Supplied", required: true },
      { name: "monthlyCapacity", label: "Monthly Capacity", required: true },
      { name: "leadTimeDays", label: "Lead Time (Days)", type: "number", defaultValue: 3 },
      { name: "phone", label: "Phone", required: true },
      { name: "status", label: "Status", type: "select", options: ACTIVE_STATUS_OPTIONS },
    ],
  },
  purchaseOrders: {
    path: paths.purchaseOrders,
    title: "Manage Purchase Orders",
    sectionLabel: "Purchase Orders",
    itemLabel: "Purchase Order",
    icon: <Invoice />,
    searchKey: "poNumber",
    useStore: useErpPurchaseOrderStore,
    dataKey: "items",
    createColumns: createPurchaseOrderColumns,
    fields: [
      { name: "poNumber", label: "PO Number", required: true },
      { name: "vendorName", label: "Vendor Name", required: true },
      { name: "material", label: "Material", required: true },
      { name: "quantity", label: "Quantity", required: true },
      { name: "totalAmount", label: "Amount (₹)", type: "number", required: true },
      { name: "expectedDate", label: "Expected Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Pending", label: "Pending" },
          { value: "Approved", label: "Approved" },
          { value: "Received", label: "Received" },
        ],
      },
    ],
  },
  salesOrders: {
    path: paths.salesOrders,
    title: "Manage Sales Orders",
    sectionLabel: "Sales Orders",
    itemLabel: "Sales Order",
    icon: <Deals />,
    searchKey: "soNumber",
    useStore: useErpSalesOrderStore,
    dataKey: "items",
    createColumns: createSalesOrderColumns,
    fields: [
      { name: "soNumber", label: "SO Number", required: true },
      { name: "customerName", label: "Customer Name", required: true },
      { name: "product", label: "Product", required: true },
      { name: "quantity", label: "Quantity", required: true },
      { name: "orderValue", label: "Order Value (₹)", type: "number", required: true },
      { name: "deliveryDate", label: "Delivery Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Confirmed", label: "Confirmed" },
          { value: "Dispatched", label: "Dispatched" },
          { value: "Delivered", label: "Delivered" },
        ],
      },
    ],
  },
  production: {
    path: paths.production,
    title: "Production & BOM Batches",
    sectionLabel: "Production / BOM",
    itemLabel: "Batch",
    icon: <Products />,
    searchKey: "batchCode",
    useStore: useErpProductionStore,
    dataKey: "items",
    createColumns: createProductionColumns,
    fields: [
      { name: "batchCode", label: "Batch Code", required: true },
      { name: "productName", label: "Product Name", required: true },
      { name: "plant", label: "Plant / Unit", required: true },
      { name: "inputMaterials", label: "Composition / Inputs", required: true, fullWidth: true },
      { name: "outputQuantity", label: "Output Quantity", required: true },
      { name: "batchDate", label: "Batch Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Scheduled", label: "Scheduled" },
          { value: "In Progress", label: "In Progress" },
          { value: "Completed", label: "Completed" },
        ],
      },
    ],
  },
  qualityControl: {
    path: paths.qualityControl,
    title: "Quality Control (QC) Inspections",
    sectionLabel: "Quality Control",
    itemLabel: "QC Inspection",
    icon: <Check />,
    searchKey: "inspectionCode",
    useStore: useErpQcStore,
    dataKey: "items",
    createColumns: createQcColumns,
    fields: [
      { name: "inspectionCode", label: "QC Inspection ID", required: true },
      { name: "batchCode", label: "Batch / Lot Code", required: true },
      { name: "productName", label: "Product Name", required: true },
      {
        name: "standard",
        label: "Standard",
        type: "select",
        options: [
          { value: "IS 269 / XRF", label: "IS 269 / XRF" },
          { value: "IS 8112", label: "IS 8112" },
          { value: "IS 1489", label: "IS 1489" },
          { value: "ASTM C22", label: "ASTM C22" },
          { value: "EN 197-1", label: "EN 197-1" },
        ],
      },
      { name: "grade", label: "Grade", required: true },
      { name: "compressiveStrength", label: "Strength / Purity", required: true },
      { name: "moisturePct", label: "Moisture %", defaultValue: "0.5%" },
      { name: "inspector", label: "Inspector", required: true },
      { name: "inspectedDate", label: "Inspection Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Passed", label: "Passed" },
          { value: "Pending", label: "Pending" },
          { value: "Failed", label: "Failed" },
        ],
      },
    ],
  },
  maintenance: {
    path: paths.maintenance,
    title: "Plant Asset Maintenance",
    sectionLabel: "Asset Maintenance",
    itemLabel: "Work Order",
    icon: <Settings />,
    searchKey: "workOrderCode",
    useStore: useErpMaintenanceStore,
    dataKey: "items",
    createColumns: createMaintenanceColumns,
    fields: [
      { name: "workOrderCode", label: "Work Order #", required: true },
      { name: "assetName", label: "Asset Name", required: true },
      { name: "plant", label: "Plant / Hub", required: true },
      {
        name: "maintenanceType",
        label: "Maintenance Type",
        type: "select",
        options: [
          { value: "Preventive Shutdown", label: "Preventive Shutdown" },
          { value: "Corrective Repair", label: "Corrective Repair" },
          { value: "Calibration", label: "Calibration" },
        ],
      },
      { name: "technician", label: "Technician", required: true },
      { name: "scheduledDate", label: "Scheduled Date", type: "date" },
      { name: "estimatedCost", label: "Estimated Cost (₹)", type: "number", defaultValue: 0 },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Scheduled", label: "Scheduled" },
          { value: "In Progress", label: "In Progress" },
          { value: "Completed", label: "Completed" },
        ],
      },
    ],
  },
  settlements: {
    path: paths.settlements,
    title: "Payments & Settlements (AP / AR)",
    sectionLabel: "Settlements",
    itemLabel: "Settlement",
    icon: <Billings />,
    searchKey: "referenceCode",
    useStore: useErpSettlementStore,
    dataKey: "items",
    createColumns: createSettlementColumns,
    fields: [
      { name: "referenceCode", label: "Settlement #", required: true },
      {
        name: "type",
        label: "Type",
        type: "select",
        options: [
          { value: "Payable (PO)", label: "Payable (PO)" },
          { value: "Receivable (SO)", label: "Receivable (SO)" },
        ],
      },
      { name: "partyName", label: "Party Name", required: true },
      { name: "orderNumber", label: "Order Number", required: true },
      { name: "amount", label: "Amount (₹)", type: "number", required: true },
      { name: "paymentMode", label: "Payment Mode", defaultValue: "RTGS" },
      { name: "dueDate", label: "Due Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Pending", label: "Pending" },
          { value: "Scheduled", label: "Scheduled" },
          { value: "Settled", label: "Settled" },
        ],
      },
    ],
  },
  ledger: {
    path: paths.ledger,
    title: "Finance & Ledger",
    sectionLabel: "Finance & Ledger",
    itemLabel: "Ledger Entry",
    icon: <Billings />,
    searchKey: "accountName",
    useStore: useErpLedgerStore,
    dataKey: "items",
    createColumns: createLedgerColumns,
    fields: [
      { name: "entryCode", label: "Entry Code", required: true },
      { name: "accountName", label: "Account / Description", required: true, fullWidth: true },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: [
          { value: "Revenue", label: "Revenue" },
          { value: "Expense", label: "Expense" },
        ],
      },
      { name: "department", label: "Department", required: true },
      { name: "entryDate", label: "Entry Date", type: "date" },
      { name: "amount", label: "Amount (₹)", type: "number", required: true },
      { name: "gstAmount", label: "GST Amount (₹)", type: "number", defaultValue: 0 },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Pending", label: "Pending" },
          { value: "Posted", label: "Posted" },
          { value: "Reconciled", label: "Reconciled" },
        ],
      },
    ],
  },
};
