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

const PRODUCT_FIELDS = [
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
  {
    name: "productType",
    label: "Product Type",
    type: "select",
    options: [
      { value: "LIMESTONE", label: "LIMESTONE" },
      { value: "GYPSUM", label: "GYPSUM" },
      { value: "FLY_ASH", label: "FLY_ASH" },
      { value: "CLINKER", label: "CLINKER" },
      { value: "OPC", label: "OPC" },
      { value: "PPC", label: "PPC" },
      { value: "WHITE_CEMENT", label: "WHITE_CEMENT" },
      { value: "OTHER", label: "OTHER" },
    ],
  },
  {
    name: "unit",
    label: "Unit",
    type: "select",
    options: [
      { value: "TON", label: "TON" },
      { value: "KG", label: "KG" },
      { value: "BAG", label: "BAG" },
      { value: "CUBIC_METER", label: "CUBIC_METER" },
    ],
  },
  { name: "costPrice", label: "Cost Price", type: "number", required: true, defaultValue: 0 },
  { name: "stockQuantity", label: "Stock Quantity", type: "number", defaultValue: 0 },
  { name: "wasteQuantity", label: "Waste Quantity", type: "number", defaultValue: 0 },
  { name: "returnQuantity", label: "Return Quantity", type: "number", defaultValue: 0 },
  { name: "currency", label: "Currency", defaultValue: "INR" },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: [
      { value: "Active", label: "Active" },
      { value: "Inactive", label: "Inactive" },
      { value: "Discontinued", label: "Discontinued" },
    ],
  },
];

const createProductColumns = ({ onView, onEdit, onDelete }) => [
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
    accessorKey: "category",
    header: ({ column }) => <SortHeader column={column} title="Category" />,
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
    accessorKey: "pricePerBag",
    header: () => <span>Price/Bag</span>,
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
    accessorKey: "totalStockValue",
    header: () => <span>Total Stock Value</span>,
    cell: ({ row }) => {
      const product = row.original;
      const effectiveStock =
        Number(product.stockQuantity || 0) -
        Number(product.wasteQuantity || 0) -
        Number(product.returnQuantity || 0);
      const value = effectiveStock * Number(product.costPrice || 0);
      return (
        <p>
          {value.toLocaleString("en-IN")} {product.currency || "INR"}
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

export const ListProducts = () => {
  const { productInfo, addProduct, updateProduct, deleteProduct } =
    useProductStore();

  return (
    <PmsCrudTable
      itemLabel="Product"
      data={productInfo}
      createColumns={createProductColumns}
      searchKey="name"
      fields={PRODUCT_FIELDS}
      onAdd={addProduct}
      onUpdate={updateProduct}
      onDelete={deleteProduct}
    />
  );
};
