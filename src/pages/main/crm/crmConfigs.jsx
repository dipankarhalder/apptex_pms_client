import {
  Billings,
  Products,
  Project,
  User,
  Reports,
  Deals,
  Phone,
  Notify,
  Activity,
} from "../../../components/common/Icons";
import { paths } from "../../../config/paths";

import { useLeadStore } from "../../../store/crm/leadStore";
import { useBillingStore } from "../../../store/crm/billingStore";
import { useCustomerStore } from "../../../store/crm/customerStore";
import { useReportStore } from "../../../store/crm/reportStore";
import { usePmsDealStore, usePmsContactStore } from "../../../store/pms/pmsStores";
import {
  useCrmTicketStore,
  useCrmQuotationStore,
  useCrmActivityLogStore,
} from "../../../store/crm/crmExtraStores";

import { createLeadColumns } from "./columns/leadColumns";
import { createAssignColumns } from "./columns/assignColumns";
import { createBillingsColumns } from "./columns/billingColumns";
import { createCustomerColumns } from "./columns/customerColumns";
import { createReportColumns } from "./columns/reportColumns";
import { createFollowupColumns } from "./columns/followupColumns";
import {
  buildColumns,
  primaryCol,
  textCol,
  dateCol,
  moneyCol,
  statusCol,
  createDealColumns,
  createContactColumns,
} from "../pms/pmsColumns";

const createQuotationColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("quoteNumber", "Quote #"),
      textCol("clientName", "Client", true),
      moneyCol("quotedAmount", "Quoted Amount"),
      dateCol("validUntil", "Valid Until"),
      textCol("owner", "Owner"),
      statusCol(),
    ],
    handlers,
  );

const createTicketColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("ticketNumber", "Ticket #"),
      textCol("customerName", "Customer", true),
      textCol("subject", "Subject"),
      textCol("priority", "Priority", true),
      textCol("assignedTo", "Owner"),
      statusCol(),
    ],
    handlers,
  );

const createActivityLogColumns = (handlers) =>
  buildColumns(
    [
      textCol("channel", "Channel", true),
      primaryCol("contactName", "Contact"),
      textCol("companyName", "Company", true),
      textCol("owner", "Owner"),
      dateCol("loggedAt", "Date"),
      statusCol(),
    ],
    handlers,
  );

const LEAD_FIELDS = [
  { name: "name", label: "Lead Name", required: true },
  { name: "companyName", label: "Company Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", required: true },
  {
    name: "source",
    label: "Source",
    type: "select",
    options: [
      { value: "website", label: "Website" },
      { value: "phone", label: "Phone" },
      { value: "email", label: "Email" },
      { value: "whatsapp", label: "Whatsapp" },
      { value: "reference", label: "Reference" },
    ],
  },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: [
      { value: "New", label: "New" },
      { value: "Contacted", label: "Contacted" },
      { value: "Converted", label: "Converted" },
      { value: "Closed", label: "Closed" },
    ],
  },
  { name: "budget", label: "Budget (₹)", type: "number", defaultValue: 0 },
  { name: "location", label: "Location" },
];

export const CRM_CONFIG = {
  leads: {
    path: paths.leadinfo,
    title: "Manage Lead Informations",
    sectionLabel: "Lead Informations",
    itemLabel: "Lead",
    icon: <Products />,
    searchKey: "companyName",
    useStore: useLeadStore,
    dataKey: "leads",
    createColumns: createLeadColumns,
    fields: LEAD_FIELDS,
  },
  assign: {
    path: paths.leadassign,
    title: "Manage Lead Assignment",
    sectionLabel: "Lead Assignments",
    itemLabel: "Lead Assignment",
    icon: <Project />,
    searchKey: "companyName",
    useStore: useLeadStore,
    dataKey: "leads",
    createColumns: createAssignColumns,
    fields: [
      ...LEAD_FIELDS,
      { name: "assignedTo", label: "Assigned To", required: true },
      { name: "assignDate", label: "Assign Date", type: "date" },
      {
        name: "pipelineStage",
        label: "Pipeline Stage",
        type: "select",
        options: [
          { value: "New Lead", label: "New Lead" },
          { value: "Qualified", label: "Qualified" },
          { value: "Proposal", label: "Proposal" },
          { value: "Won", label: "Won" },
          { value: "Lost", label: "Lost" },
        ],
      },
    ],
  },
  followups: {
    path: paths.followup,
    title: "Manage Follow-ups",
    sectionLabel: "Follow-ups",
    itemLabel: "Follow-up",
    icon: <Project />,
    searchKey: "name",
    useStore: useLeadStore,
    dataKey: "leads",
    createColumns: createFollowupColumns,
    fields: [
      { name: "name", label: "Contact Name", required: true },
      { name: "companyName", label: "Company Name", required: true },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Phone" },
      { name: "followUpDate", label: "Follow-up Date", type: "date", required: true },
      { name: "assignedTo", label: "Sales Person", required: true },
      {
        name: "pipelineStage",
        label: "Stage",
        type: "select",
        options: [
          { value: "New Lead", label: "New Lead" },
          { value: "Qualified", label: "Qualified" },
          { value: "Proposal", label: "Proposal" },
          { value: "Won", label: "Won" },
          { value: "Lost", label: "Lost" },
        ],
      },
    ],
  },
  deals: {
    path: paths.deals,
    title: "Manage Deals",
    sectionLabel: "Deals",
    itemLabel: "Deal",
    icon: <Deals />,
    searchKey: "title",
    useStore: usePmsDealStore,
    dataKey: "items",
    createColumns: createDealColumns,
    fields: [
      { name: "title", label: "Deal Title", required: true, fullWidth: true },
      { name: "clientName", label: "Client Name", required: true },
      { name: "owner", label: "Owner", required: true },
      { name: "value", label: "Deal Value (₹)", type: "number", required: true },
      {
        name: "stage",
        label: "Stage",
        type: "select",
        options: [
          { value: "Qualified", label: "Qualified" },
          { value: "Proposal", label: "Proposal" },
          { value: "Negotiation", label: "Negotiation" },
          { value: "Closed Won", label: "Closed Won" },
          { value: "Closed Lost", label: "Closed Lost" },
        ],
      },
      { name: "closingDate", label: "Closing Date", type: "date" },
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
  contacts: {
    path: paths.contacts,
    title: "Manage Contacts",
    sectionLabel: "Contacts",
    itemLabel: "Contact",
    icon: <Phone />,
    searchKey: "name",
    useStore: usePmsContactStore,
    dataKey: "items",
    createColumns: createContactColumns,
    fields: [
      { name: "name", label: "Full Name", required: true },
      { name: "companyName", label: "Company Name", required: true },
      { name: "designation", label: "Role / Designation", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", required: true },
      { name: "city", label: "City" },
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
  billing: {
    path: paths.crmbilling,
    title: "Manage Billing Informations",
    sectionLabel: "Billing Informations",
    itemLabel: "Billing",
    icon: <Billings />,
    searchKey: "clientName",
    useStore: useBillingStore,
    dataKey: "billings",
    createColumns: createBillingsColumns,
    fields: [
      {
        name: "billingType",
        label: "Billing Type",
        type: "select",
        options: [
          { value: "Final Invoice", label: "Final Invoice" },
          { value: "Proforma Invoice", label: "Proforma Invoice" },
          { value: "Estimate", label: "Estimate" },
        ],
      },
      { name: "companyName", label: "Company Name", required: true },
      { name: "clientName", label: "Client Name", required: true },
      { name: "billingDate", label: "Billing Date", type: "date" },
      { name: "totalAmount", label: "Total Amount (₹)", type: "number", required: true },
      { name: "assignedSalesPerson", label: "Sales Person", required: true },
      {
        name: "paymentStatus",
        label: "Payment Status",
        type: "select",
        options: [
          { value: "Paid", label: "Paid" },
          { value: "Pending", label: "Pending" },
          { value: "Estimate Sent", label: "Estimate Sent" },
          { value: "Estimate Shared", label: "Estimate Shared" },
        ],
      },
    ],
  },
  customer: {
    path: paths.crmcustomers,
    title: "Manage Customer Informations",
    sectionLabel: "Customer Informations",
    itemLabel: "Customer",
    icon: <User />,
    searchKey: "name",
    useStore: useCustomerStore,
    dataKey: "customers",
    createColumns: createCustomerColumns,
    fields: [
      { name: "name", label: "Contact Name", required: true },
      { name: "companyName", label: "Company Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", required: true },
      { name: "assignedAccountManager", label: "Account Manager", required: true },
      { name: "leadId", label: "Lead ID" },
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
  reports: {
    path: paths.crmreport,
    title: "Manage All Reports",
    sectionLabel: "Report Informations",
    itemLabel: "Report",
    icon: <Reports />,
    searchKey: "title",
    useStore: useReportStore,
    dataKey: "reports",
    createColumns: createReportColumns,
    fields: [
      { name: "title", label: "Report Title", required: true, fullWidth: true },
      {
        name: "reportType",
        label: "Report Type",
        type: "select",
        options: [
          { value: "Lead Summary", label: "Lead Summary" },
          { value: "Pipeline Report", label: "Pipeline Report" },
          { value: "Sales Performance", label: "Sales Performance" },
        ],
      },
      { name: "timePeriod", label: "Time Period", defaultValue: "Feb 2026" },
      { name: "generatedAt", label: "Generated Date", type: "date" },
      { name: "generatedBy", label: "Generated By", defaultValue: "Admin" },
    ],
  },
  quotations: {
    path: paths.crmQuotations,
    title: "Manage Quotations & Proposals",
    sectionLabel: "Quotations",
    itemLabel: "Quotation",
    icon: <Billings />,
    searchKey: "quoteNumber",
    useStore: useCrmQuotationStore,
    dataKey: "items",
    createColumns: createQuotationColumns,
    fields: [
      { name: "quoteNumber", label: "Quote Number", required: true },
      { name: "clientName", label: "Client Name", required: true },
      { name: "productSummary", label: "Product Summary", required: true, fullWidth: true },
      { name: "quotedAmount", label: "Quoted Amount (₹)", type: "number", required: true },
      { name: "validUntil", label: "Valid Until", type: "date" },
      { name: "owner", label: "Sales Owner", required: true },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Draft", label: "Draft" },
          { value: "Sent", label: "Sent" },
          { value: "Accepted", label: "Accepted" },
        ],
      },
    ],
  },
  tickets: {
    path: paths.crmTickets,
    title: "Customer Support Tickets",
    sectionLabel: "Support Tickets",
    itemLabel: "Ticket",
    icon: <Notify />,
    searchKey: "ticketNumber",
    useStore: useCrmTicketStore,
    dataKey: "items",
    createColumns: createTicketColumns,
    fields: [
      { name: "ticketNumber", label: "Ticket #", required: true },
      { name: "customerName", label: "Customer Name", required: true },
      { name: "subject", label: "Subject / Issue", required: true, fullWidth: true },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: [
          { value: "Packaging / Return", label: "Packaging / Return" },
          { value: "Quality Document", label: "Quality Document" },
          { value: "Logistics", label: "Logistics" },
          { value: "Billing", label: "Billing" },
        ],
      },
      { name: "relatedOrder", label: "Order / Challan #" },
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
      { name: "assignedTo", label: "Assigned To", required: true },
      { name: "createdDate", label: "Created Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Open", label: "Open" },
          { value: "In Progress", label: "In Progress" },
          { value: "Resolved", label: "Resolved" },
        ],
      },
    ],
  },
  activityLogs: {
    path: paths.crmActivityLogs,
    title: "Call & Email Activity Log",
    sectionLabel: "Activity Logs",
    itemLabel: "Activity Log",
    icon: <Activity />,
    searchKey: "companyName",
    useStore: useCrmActivityLogStore,
    dataKey: "items",
    createColumns: createActivityLogColumns,
    fields: [
      {
        name: "channel",
        label: "Channel",
        type: "select",
        options: [
          { value: "Call", label: "Call" },
          { value: "Email", label: "Email" },
          { value: "Meeting", label: "Meeting" },
          { value: "Whatsapp", label: "Whatsapp" },
        ],
      },
      { name: "contactName", label: "Contact Name", required: true },
      { name: "companyName", label: "Company Name", required: true },
      { name: "summary", label: "Summary", required: true, fullWidth: true },
      { name: "owner", label: "Owner", required: true },
      { name: "loggedAt", label: "Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Completed", label: "Completed" },
          { value: "Scheduled", label: "Scheduled" },
        ],
      },
    ],
  },
};
