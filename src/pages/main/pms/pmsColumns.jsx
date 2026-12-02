import styled from "styled-components";
import moment from "moment";
import { Edit, Delete, View } from "../../../components/common/Icons";
import { SortHeader } from "../../../shared/SortHeader";
import { fontSize, fontWeight } from "../../../styles/mixins";

const PrimaryCell = styled.p`
  ${fontSize("13px")}
  ${fontWeight("500")}
  text-decoration: underline;
  color: ${({ theme }) => theme.colors.blue30};
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.blue10};
  }
`;

const TagBadge = styled.span`
  display: inline-block;
  padding: 3px 8px;
  border-radius: 6px;
  ${fontSize("11px")}
  ${fontWeight("500")}
  color: ${({ theme, $tone }) =>
    $tone === "good"
      ? theme.colors.green30
      : $tone === "bad"
        ? theme.colors.red30
        : $tone === "warn"
          ? theme.colors.orange40
          : theme.colors.blue30};
  background: ${({ theme, $tone }) =>
    $tone === "good"
      ? theme.colors.green100
      : $tone === "bad"
        ? theme.colors.red100
        : $tone === "warn"
          ? theme.colors.orange100
          : theme.colors.blue100};
  border: 1px solid
    ${({ theme, $tone }) =>
      $tone === "good"
        ? theme.colors.green30
        : $tone === "bad"
          ? theme.colors.red30
          : $tone === "warn"
            ? theme.colors.orange40
            : theme.colors.blue30};
`;

const getTone = (status = "") => {
  const s = status.toLowerCase();
  if (
    [
      "active",
      "completed",
      "closed won",
      "delivered",
      "paid",
      "approved",
      "published",
      "regular",
      "read",
      "passed",
      "verified",
      "achieved",
      "settled",
      "reconciled",
      "matched",
      "resolved",
      "accepted",
      "success",
      "mitigated",
      "reimbursed",
      "deposited",
      "filed",
    ].includes(s)
  ) {
    return "good";
  }
  if (
    [
      "inactive",
      "closed lost",
      "delayed",
      "overdue",
      "unread",
      "irregular",
      "failed",
      "rejected",
      "open",
    ].includes(s)
  ) {
    return "bad";
  }
  if (
    [
      "pending",
      "pending review",
      "pending qc",
      "maintenance",
      "processing",
      "scheduled",
      "loading",
      "draft",
      "on hold",
      "acknowledged",
    ].includes(s)
  ) {
    return "warn";
  }
  return "info";
};

const formatINR = (value) =>
  value != null
    ? `₹ ${Number(value).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`
    : "-";

const selectCol = () => ({
  id: "select",
  header: ({ table }) => (
    <input
      type="checkbox"
      id="select-row"
      checked={table.getIsAllPageRowsSelected()}
      onChange={table.getToggleAllPageRowsSelectedHandler()}
    />
  ),
  cell: ({ row }) => (
    <input
      type="checkbox"
      checked={row.getIsSelected()}
      onChange={row.getToggleSelectedHandler()}
    />
  ),
  enableSorting: false,
  enableHiding: false,
});

export const primaryCol = (accessorKey, title) => (onView) => ({
  accessorKey,
  enableSorting: true,
  header: ({ column }) => <SortHeader column={column} title={title} />,
  cell: ({ row }) => (
    <PrimaryCell onClick={() => onView?.(row.original)}>
      {row.original[accessorKey]}
    </PrimaryCell>
  ),
});

export const textCol = (accessorKey, title, sortable = false) => ({
  accessorKey,
  enableSorting: sortable,
  header: sortable
    ? ({ column }) => <SortHeader column={column} title={title} />
    : () => <span>{title}</span>,
});

export const dateCol = (accessorKey, title) => ({
  accessorKey,
  header: () => <span>{title}</span>,
  cell: ({ row }) => {
    const val = row.original[accessorKey];
    return <span>{val ? moment(val).format("MMM DD, YYYY") : "-"}</span>;
  },
});

export const moneyCol = (accessorKey, title) => ({
  accessorKey,
  header: () => <span>{title}</span>,
  cell: ({ row }) => <span>{formatINR(row.original[accessorKey])}</span>,
});

export const statusCol = (accessorKey = "status", title = "Status") => ({
  accessorKey,
  header: ({ column }) => <SortHeader column={column} title={title} />,
  cell: ({ row }) => {
    const val = row.original[accessorKey] || "-";
    return <TagBadge $tone={getTone(val)}>{val}</TagBadge>;
  },
});

export const actionsCol = ({ onView, onEdit, onDelete }) => ({
  id: "actions",
  header: "Action",
  cell: ({ row }) => (
    <div className="app_table_row_btns">
      <button
        type="button"
        title="View details"
        className="app_table_view_btn"
        onClick={() => onView?.(row.original)}
      >
        <View />
      </button>
      <button
        type="button"
        title="Edit"
        className="app_table_edit_btn"
        onClick={() => onEdit(row.original)}
      >
        <Edit />
      </button>
      <button
        type="button"
        title="Delete"
        className="app_table_delete_btn"
        onClick={() => onDelete(row.original.id)}
      >
        <Delete />
      </button>
    </div>
  ),
});

export const buildColumns = (middleCols, handlers) => [
  selectCol(),
  ...middleCols.map((col) =>
    typeof col === "function" ? col(handlers.onView) : col,
  ),
  actionsCol(handlers),
];

export const createContactColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("name", "Name"),
      textCol("companyName", "Company", true),
      textCol("designation", "Role"),
      textCol("phone", "Phone"),
      statusCol(),
    ],
    handlers,
  );

export const createDealColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("title", "Deal Title"),
      textCol("clientName", "Client", true),
      moneyCol("value", "Deal Value"),
      textCol("stage", "Stage", true),
      dateCol("closingDate", "Closing Date"),
      statusCol(),
    ],
    handlers,
  );

export const createActivityColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("title", "Activity"),
      textCol("type", "Type", true),
      textCol("assignedTo", "Assigned To"),
      dateCol("scheduledDate", "Scheduled"),
      textCol("priority", "Priority", true),
      statusCol(),
    ],
    handlers,
  );

export const createVendorColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("name", "Vendor Name"),
      textCol("code", "Code", true),
      textCol("category", "Category", true),
      textCol("phone", "Phone"),
      textCol("rating", "Rating"),
      statusCol(),
    ],
    handlers,
  );

export const createSupplierColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("name", "Supplier Name"),
      textCol("code", "Code", true),
      textCol("materialSupplied", "Material"),
      textCol("monthlyCapacity", "Capacity"),
      statusCol(),
    ],
    handlers,
  );

export const createTrackingColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("trackingCode", "Tracking ID"),
      textCol("productName", "Product", true),
      textCol("quantity", "Quantity"),
      textCol("destination", "Destination"),
      dateCol("eta", "ETA"),
      statusCol(),
    ],
    handlers,
  );

export const createProjectColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("name", "Project Name"),
      textCol("code", "Code", true),
      textCol("clientName", "Client", true),
      moneyCol("budget", "Budget"),
      textCol("progress", "Progress"),
      statusCol(),
    ],
    handlers,
  );

export const createTimesheetColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("memberName", "Member"),
      textCol("project", "Project", true),
      dateCol("logDate", "Date"),
      {
        accessorKey: "hoursLogged",
        header: () => <span>Hours</span>,
        cell: ({ row }) => <span>{row.original.hoursLogged} hrs</span>,
      },
      statusCol(),
    ],
    handlers,
  );

export const createTaskColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("title", "Task"),
      textCol("project", "Project", true),
      textCol("assignee", "Assignee"),
      dateCol("dueDate", "Due Date"),
      statusCol(),
    ],
    handlers,
  );

export const createAssetColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("name", "Asset Name"),
      textCol("assetCode", "Code", true),
      textCol("category", "Category", true),
      moneyCol("purchaseValue", "Value"),
      statusCol(),
    ],
    handlers,
  );

export const createPmsReportColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("title", "Report Title"),
      textCol("reportType", "Type", true),
      textCol("project", "Project"),
      dateCol("generatedAt", "Generated"),
      statusCol(),
    ],
    handlers,
  );

export const createScheduleColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("title", "Schedule"),
      textCol("project", "Project", true),
      textCol("owner", "Owner"),
      dateCol("startDate", "Start"),
      dateCol("endDate", "End"),
      statusCol(),
    ],
    handlers,
  );

export const createTeamColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("name", "Team Name"),
      textCol("lead", "Team Lead", true),
      textCol("department", "Department", true),
      textCol("membersCount", "Members"),
      statusCol(),
    ],
    handlers,
  );

export const createClientColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("name", "Client Name"),
      textCol("contactPerson", "Contact"),
      textCol("city", "City"),
      moneyCol("contractValue", "Contract Value"),
      statusCol(),
    ],
    handlers,
  );

export const createInvoiceColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("invoiceNumber", "Invoice #"),
      textCol("clientName", "Client", true),
      dateCol("dueDate", "Due Date"),
      moneyCol("amount", "Amount"),
      statusCol(),
    ],
    handlers,
  );

export const createOnboardColumns = (handlers) =>
  buildColumns(
    [
      textCol("employeeCode", "Emp ID", true),
      primaryCol("name", "Name"),
      textCol("role", "Role"),
      textCol("department", "Department", true),
      textCol("assignedProject", "Project"),
      dateCol("joiningDate", "Joined"),
      textCol("checklistProgress", "Checklist"),
      statusCol(),
    ],
    handlers,
  );

export const createMemberColumns = (handlers) =>
  buildColumns(
    [
      textCol("employeeCode", "Emp ID", true),
      primaryCol("name", "Name"),
      textCol("designation", "Designation"),
      textCol("department", "Department", true),
      textCol("email", "Email"),
      textCol("allocation", "Allocation"),
      statusCol(),
    ],
    handlers,
  );

export const createSalaryColumns = (handlers) =>
  buildColumns(
    [
      textCol("employeeCode", "Emp ID", true),
      primaryCol("name", "Name"),
      textCol("department", "Department", true),
      textCol("payPeriod", "Period"),
      moneyCol("grossSalary", "Gross"),
      moneyCol("deductions", "Deductions"),
      moneyCol("netSalary", "Net Pay"),
      statusCol(),
    ],
    handlers,
  );

export const createAttendanceColumns = (handlers) =>
  buildColumns(
    [
      textCol("employeeCode", "Emp ID", true),
      primaryCol("name", "Name"),
      textCol("department", "Department", true),
      textCol("month", "Month"),
      textCol("presentDays", "Present"),
      textCol("leaveDays", "Leave"),
      textCol("absentDays", "Absent"),
      textCol("overtimeHours", "OT (hrs)"),
      statusCol(),
    ],
    handlers,
  );

export const createResourceReportColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("title", "Report Title"),
      textCol("category", "Category", true),
      textCol("department", "Department"),
      textCol("period", "Period"),
      textCol("utilizationRate", "Utilization"),
      textCol("generatedBy", "Generated By"),
      statusCol(),
    ],
    handlers,
  );

export const createNotificationColumns = (handlers) =>
  buildColumns(
    [
      primaryCol("title", "Notification"),
      textCol("module", "Module", true),
      textCol("priority", "Priority", true),
      textCol("recipient", "Recipient"),
      textCol("createdAt", "Timestamp"),
      statusCol(),
    ],
    handlers,
  );
