import { Vendors, Teams, Tracking } from "../../../components/common/Icons";
import { paths } from "../../../config/paths";
import {
  usePmsVendorStore,
  usePmsSupplierStore,
  usePmsTrackingStore,
} from "../../../store/pms/pmsStores";
import {
  createVendorColumns,
  createSupplierColumns,
  createTrackingColumns,
} from "../pms/pmsColumns";

const ACTIVE_STATUS_OPTIONS = [
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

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
};
