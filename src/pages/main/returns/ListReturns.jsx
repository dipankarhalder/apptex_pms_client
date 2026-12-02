import styled from "styled-components";
import { Edit, Delete, View } from "../../../components/common/Icons";
import { SortHeader } from "../../../shared/SortHeader";
import { useProductStore } from "../../../store/productStore";
import { PmsCrudTable } from "../pms/PmsCrudTable";
import { fontSize, fontWeight } from "../../../styles/mixins";

export const AppNameColumnHeading = styled.p`
  ${fontSize("14px")}
  ${fontWeight("500")}
  text-decoration: underline;
  color: ${({ theme }) => theme.colors.blue30};
  cursor: pointer;
`;

const RETURN_FIELDS = [
  { name: "name", label: "Product Name", required: true },
  { name: "code", label: "Product Code", required: true },
  {
    name: "category",
    label: "Category",
    type: "select",
    options: [
      { value: "RAW_MATERIAL", label: "RAW_MATERIAL" },
      { value: "INTERMEDIATE", label: "INTERMEDIATE" },
      { value: "FINISHED_GOOD", label: "FINISHED_GOOD" },
      { value: "BY_PRODUCT", label: "BY_PRODUCT" },
    ],
  },
  { name: "productType", label: "Product Type", defaultValue: "OPC" },
  { name: "unit", label: "Unit", defaultValue: "Ton" },
  { name: "costPrice", label: "Cost Price", type: "number", defaultValue: 0 },
  { name: "stockQuantity", label: "Stock Quantity", type: "number", defaultValue: 0 },
  { name: "wasteQuantity", label: "Waste Quantity", type: "number", defaultValue: 0 },
  { name: "returnQuantity", label: "Return Quantity", type: "number", required: true, defaultValue: 0 },
  { name: "refundDone", label: "Refund Completed", type: "boolean", defaultValue: false },
  { name: "currency", label: "Currency", defaultValue: "INR" },
];

const createReturnColumns = ({ onView, onEdit, onDelete }) => [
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
    accessorKey: "costPrice",
    header: () => <span>Cost/Ton</span>,
    cell: ({ row }) => {
      const product = row.original;
      return (
        <p>
          {Number(product.costPrice || 0).toLocaleString("en-IN")}{" "}
          {product.currency || "INR"} / {product.unit || "TON"}
        </p>
      );
    },
  },
  {
    accessorKey: "stockQuantity",
    header: () => <span>Stock</span>,
    cell: ({ row }) => {
      const product = row.original;
      const effectiveStock =
        Number(product.stockQuantity || 0) -
        Number(product.wasteQuantity || 0) -
        Number(product.returnQuantity || 0);
      return (
        <p>
          {effectiveStock.toLocaleString("en-IN")} {product.unit || "TON"}{" "}
          (usable)
        </p>
      );
    },
  },
  {
    accessorKey: "wasteQuantity",
    header: () => <span>Waste</span>,
    cell: ({ row }) => {
      const product = row.original;
      return (
        <p>
          {Number(product.wasteQuantity || 0).toLocaleString("en-IN")}{" "}
          {product.unit || "TON"}
        </p>
      );
    },
  },
  {
    accessorKey: "returnQuantity",
    header: () => <span>Return</span>,
    cell: ({ row }) => {
      const product = row.original;
      return (
        <p>
          {Number(product.returnQuantity || 0).toLocaleString("en-IN")}{" "}
          {product.unit || "TON"}
        </p>
      );
    },
  },
  {
    accessorKey: "refundAmount",
    header: () => <span>Refund Amount</span>,
    cell: ({ row }) => {
      const product = row.original;
      const refund = product.refundDone
        ? Number(product.returnQuantity || 0) * Number(product.costPrice || 0)
        : 0;
      return (
        <p>
          {refund.toLocaleString("en-IN")} {product.currency || "INR"}
        </p>
      );
    },
  },
  {
    accessorKey: "pricePerBag",
    header: () => <span>Price per/bag</span>,
    cell: ({ row }) => {
      const product = row.original;
      const perBagPrice = (Number(product.costPrice || 0) / 1000) * 50;
      return (
        <p>
          {perBagPrice.toLocaleString("en-IN")} {product.currency || "INR"}
        </p>
      );
    },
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

export const ListReturns = () => {
  const { productInfo, addProduct, updateProduct, deleteProduct } =
    useProductStore();

  return (
    <PmsCrudTable
      itemLabel="Return"
      data={productInfo}
      createColumns={createReturnColumns}
      searchKey="name"
      fields={RETURN_FIELDS}
      onAdd={addProduct}
      onUpdate={updateProduct}
      onDelete={deleteProduct}
    />
  );
};
