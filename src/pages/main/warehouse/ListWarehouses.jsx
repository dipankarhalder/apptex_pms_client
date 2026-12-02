import styled from "styled-components";
import moment from "moment";
import { Edit, Delete, View } from "../../../components/common/Icons";
import { SortHeader } from "../../../shared/SortHeader";
import { useWarehouseStore } from "../../../store/warehouseStore";
import { PmsCrudTable } from "../pms/PmsCrudTable";
import { fontSize, fontWeight } from "../../../styles/mixins";

export const AppNameColumnHeading = styled.p`
  ${fontSize("14px")}
  ${fontWeight("500")}
  text-decoration: underline;
  color: ${({ theme }) => theme.colors.blue30};
  cursor: pointer;
`;

const WAREHOUSE_FIELDS = [
  { name: "name", label: "Warehouse Name", required: true },
  { name: "code", label: "Warehouse Code", required: true },
  {
    name: "type",
    label: "Type",
    type: "select",
    options: [
      { value: "Distribution Center", label: "Distribution Center" },
      { value: "Fulfillment", label: "Fulfillment" },
      { value: "Bulk Storage", label: "Bulk Storage" },
    ],
  },
  { name: "capacity", label: "Capacity (units)", type: "number", defaultValue: 10000 },
  { name: "operationalSince", label: "Operated From", type: "date" },
  { name: "managerName", label: "Manager Name", required: true },
  { name: "phone", label: "Phone" },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: [
      { value: "Active", label: "Active" },
      { value: "Inactive", label: "Inactive" },
    ],
  },
];

const createWarehouseColumns = ({ onView, onEdit, onDelete }) => [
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
    enableSorting: true,
    enableSortingRemoval: true,
    header: ({ column }) => <SortHeader column={column} title="Name" />,
    cell: ({ row }) => (
      <AppNameColumnHeading onClick={() => onView?.(row.original)}>
        {row.original.name}
      </AppNameColumnHeading>
    ),
  },
  {
    accessorKey: "code",
    header: ({ column }) => <SortHeader column={column} title="Code" />,
  },
  {
    accessorKey: "capacity",
    header: () => <span>Capacity</span>,
    cell: ({ row }) => {
      const capacity = Number(row.original.capacity || 0);
      return <span>{capacity.toLocaleString("en-IN")} units</span>;
    },
  },
  {
    accessorKey: "operationalSince",
    header: () => <span>Operated from</span>,
    cell: ({ row }) => {
      const raw = row.original.operationalSince;
      return <span>{raw ? moment(raw).format("MMM DD, YYYY") : "-"}</span>;
    },
  },
  {
    accessorKey: "managerName",
    header: () => <span>Manager</span>,
  },
  {
    accessorKey: "phone",
    header: () => <span>Phone</span>,
  },
  {
    accessorKey: "type",
    header: ({ column }) => <SortHeader column={column} title="Type" />,
  },
  {
    accessorKey: "status",
    header: ({ column }) => <SortHeader column={column} title="Status" />,
    cell: ({ row }) => (
      <p>
        {row.original.status === "Active" ? (
          <span className="active-item">Active</span>
        ) : (
          <span className="inactive-item">Inactive</span>
        )}
      </p>
    ),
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

export const ListWarehouses = () => {
  const { warehouseList, addWarehouse, updateWarehouse, deleteWarehouse } =
    useWarehouseStore();

  return (
    <PmsCrudTable
      itemLabel="Warehouse"
      data={warehouseList}
      createColumns={createWarehouseColumns}
      searchKey="name"
      fields={WAREHOUSE_FIELDS}
      onAdd={addWarehouse}
      onUpdate={updateWarehouse}
      onDelete={deleteWarehouse}
    />
  );
};
