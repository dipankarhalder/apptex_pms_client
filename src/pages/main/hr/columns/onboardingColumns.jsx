import {
  Edit,
  Delete,
  View,
  Uarrow,
  Darrow,
  Larrow,
} from "../../../../components/common/Icons";
import { SortHeader } from "../../../../shared/SortHeader";
import { AppNameColumnHeading, AppStatusPtag } from "./styles";

export const createOnboardingColumns = ({ onView, onEdit, onDelete }) => [
  {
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
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <SortHeader column={column} title="Employee Name" />
    ),
    cell: ({ row }) => (
      <AppNameColumnHeading>{row.original.name}</AppNameColumnHeading>
    ),
  },

  {
    accessorKey: "employeeId",
    header: () => <span>Employee ID</span>,
    cell: ({ row }) => row.original.employeeId,
  },

  {
    accessorKey: "dateOfJoining",
    header: ({ column }) => <SortHeader column={column} title="Joining Date" />,
    cell: ({ row }) => row.original.dateOfJoining,
  },

  {
    accessorKey: "documents",
    header: () => <span>Documents</span>,
    cell: ({ row }) => {
      const docs = row.original.documents;
      const total = Object.keys(docs).length;
      const submitted = Object.values(docs).filter(
        (doc) => doc.submitted,
      ).length;

      return `${submitted}/${total} Submitted`;
    },
  },

  {
    accessorKey: "onboardingStatus",
    header: ({ column }) => <SortHeader column={column} title="Status" />,
    cell: ({ row }) => {
      const status = row.original.onboardingStatus;
      const className =
        status === "Completed"
          ? "national"
          : status === "In Progress"
            ? "festival"
            : status === "On Hold"
              ? "hold"
              : "danger";

      return (
        <AppStatusPtag>
          <p className={className}>{status}</p>
        </AppStatusPtag>
      );
    },
  },

  {
    accessorKey: "remarks",
    header: ({ column }) => <SortHeader column={column} title="Remarks" />,
    cell: ({ row }) => row.original.remarks,
  },

  {
    accessorKey: "actions",
    header: "Action",
    cell: ({ row }) => (
      <div className="app_table_row_btns">
        {onView && (
          <button
            className="app_table_view_btn"
            onClick={() => onView(row.original.employeeId)}
            title="View details"
          >
            <View />
          </button>
        )}
        <button
          className="app_table_edit_btn"
          onClick={() => onEdit(row.original.employeeId)}
          title="Edit"
        >
          <Edit />
        </button>
        <button
          className="app_table_delete_btn"
          onClick={() => onDelete(row.original.employeeId)}
          title="Delete"
        >
          <Delete />
        </button>
      </div>
    ),
  },
];
