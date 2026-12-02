import styled from "styled-components";
import { Edit, Delete, View } from "../../../components/common/Icons";
import { SortHeader } from "../../../shared/SortHeader";
import { useStatusStore } from "../../../store/statusStore";
import { PmsCrudTable } from "../pms/PmsCrudTable";
import { fontSize, fontWeight } from "../../../styles/mixins";

export const AppNameColumnHeading = styled.p`
  cursor: pointer;

  & > span {
    ${fontWeight("500")}
    ${fontSize("12px")}
    padding: 3px 8px;
    border-radius: 4px;
    border: 1px solid ${({ $color, theme }) => $color || theme.colors.blue30};
    color: ${({ $color, theme }) => $color || theme.colors.blue30};
  }
`;

const STATUS_FIELDS = [
  { name: "code", label: "Code", required: true },
  { name: "label", label: "Label", required: true },
  { name: "groupName", label: "Group Name", required: true, defaultValue: "Task Status" },
  { name: "groupKey", label: "Group Key", required: true, defaultValue: "TASK_STATUS" },
  { name: "color", label: "Color Hex", defaultValue: "#2563EB" },
  { name: "description", label: "Description", fullWidth: true },
];

const createStatusColumns = ({ onView, onEdit, onDelete }) => [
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
    accessorKey: "code",
    header: ({ column }) => <SortHeader column={column} title="Code" />,
  },
  {
    accessorKey: "label",
    enableSorting: true,
    enableSortingRemoval: true,
    header: ({ column }) => <SortHeader column={column} title="Status" />,
    cell: ({ row }) => {
      const status = row.original;
      return (
        <AppNameColumnHeading
          $color={status.color}
          onClick={() => onView?.(status)}
        >
          <span>{status.label}</span>
        </AppNameColumnHeading>
      );
    },
  },
  {
    accessorKey: "groupName",
    header: ({ column }) => <SortHeader column={column} title="Group" />,
  },
  {
    accessorKey: "groupKey",
    header: ({ column }) => <SortHeader column={column} title="GroupKey" />,
  },
  {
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
          onClick={() => onDelete(row.original)}
        >
          <Delete />
        </button>
      </div>
    ),
  },
];

export const ListStatuses = () => {
  const { statusList, addStatus, updateStatus, deleteStatus } =
    useStatusStore();

  return (
    <PmsCrudTable
      itemLabel="Status"
      data={statusList}
      createColumns={createStatusColumns}
      searchKey="label"
      fields={STATUS_FIELDS}
      onAdd={addStatus}
      onUpdate={updateStatus}
      onDelete={deleteStatus}
    />
  );
};
