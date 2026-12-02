import moment from "moment";
import styled from "styled-components";
import { Edit, Delete, View } from "../../../components/common/Icons";
import { SortHeader } from "../../../shared/SortHeader";
import { useCompanyStore } from "../../../store/companyStore";
import { PmsCrudTable } from "../pms/PmsCrudTable";
import { fontSize, fontWeight } from "../../../styles/mixins";

export const AppNameColumnHeading = styled.p`
  ${fontSize("14px")}
  ${fontWeight("500")}
  text-decoration: underline;
  color: ${({ theme }) => theme.colors.blue30};
  cursor: pointer;
`;

export const AppIndustriesInfo = styled.div`
  display: flex;
  flex-direction: column;

  .app_type_col {
    padding: 2px 4px;
    border-radius: 3px;
    border: 1px solid ${({ theme }) => theme.colors.blue30};
    color: ${({ theme }) => theme.colors.blue30};
  }
`;

const COMPANY_FIELDS = [
  { name: "name", label: "Company Name", required: true },
  { name: "code", label: "Company Code", required: true },
  {
    name: "type",
    label: "Type",
    type: "select",
    options: [
      { value: "Private", label: "Private" },
      { value: "Public", label: "Public" },
      { value: "Government", label: "Government" },
      { value: "Non-Profit", label: "Non-Profit" },
    ],
  },
  { name: "industry", label: "Industry", required: true },
  { name: "taxId", label: "Tax ID" },
  { name: "foundedAt", label: "Founded Date", type: "date" },
  { name: "employeesCount", label: "Employees Count", type: "number", defaultValue: 0 },
  { name: "annualTurnover", label: "Annual Turnover (₹)", type: "number", defaultValue: 0 },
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

const createCompanyColumns = ({ onView, onEdit, onDelete }) => [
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
    header: () => <span>Code</span>,
  },
  {
    accessorKey: "industry",
    header: () => <span>Industry</span>,
    cell: ({ row }) => (
      <AppIndustriesInfo>
        <p>{row.original.industry || "-"}</p>
      </AppIndustriesInfo>
    ),
  },
  {
    accessorKey: "taxId",
    header: () => <span>Tax ID</span>,
  },
  {
    accessorKey: "foundedAt",
    header: () => <span>Founded</span>,
    cell: ({ row }) => {
      const foundedAt = row.original.foundedAt;
      return (
        <span>
          {foundedAt ? moment(foundedAt).format("MMM DD, YYYY") : "-"}
        </span>
      );
    },
  },
  {
    accessorKey: "employeesCount",
    header: () => <span>Emp Count</span>,
    cell: ({ row }) => {
      const value = row.original.employeesCount;
      if (!value) return <span>-</span>;
      return (
        <span>
          {Number(value).toLocaleString("en-IN")} people{value > 1 ? "s" : ""}
        </span>
      );
    },
  },
  {
    accessorKey: "annualTurnover",
    header: () => <span>Turn Count</span>,
    cell: ({ row }) => {
      const value = row.original.annualTurnover;
      if (!value) return <span>-</span>;
      return (
        <span>
          ₹{" "}
          {Number(value).toLocaleString("en-IN", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          })}
        </span>
      );
    },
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

export const ListCompanies = () => {
  const { companyInfo, addCompany, updateCompany, deleteCompany } =
    useCompanyStore();

  return (
    <PmsCrudTable
      itemLabel="Company"
      data={companyInfo}
      createColumns={createCompanyColumns}
      searchKey="name"
      fields={COMPANY_FIELDS}
      onAdd={addCompany}
      onUpdate={updateCompany}
      onDelete={deleteCompany}
    />
  );
};
