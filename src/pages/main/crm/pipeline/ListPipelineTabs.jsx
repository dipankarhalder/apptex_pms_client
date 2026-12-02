import { useState, useMemo } from "react";
import styled from "styled-components";
import {
  Edit,
  Delete,
  View,
  Phone,
  Email,
  Website,
  Whatsapp,
  User,
} from "../../../../components/common/Icons";
import { DataTable } from "../../../../shared/DataTable";
import { SortHeader } from "../../../../shared/SortHeader";
import { Button } from "../../../../shared/Button";
import { useLeadStore } from "../../../../store/crm/leadStore";
import { useToast } from "../../../../hooks/elem/useToast";
import { PmsFormModal } from "../../pms/PmsFormModal";
import { ConfirmDeleteModal } from "../../pms/ConfirmDeleteModal";
import { PmsDetailsDrawer } from "../../pms/PmsDetailsDrawer";
import { AppNameColumnHeading, AppSpanIconCover } from "./style";
import { fontSize } from "../../../../styles/mixins";

const AddButton = styled(Button)`
  padding: 8px 14px;
  ${fontSize("12px")}
`;

const SOURCE_MAP = {
  phone: { icon: <Phone />, label: "Phone" },
  email: { icon: <Email />, label: "Email" },
  website: { icon: <Website />, label: "Website" },
  whatsapp: { icon: <Whatsapp />, label: "Whatsapp" },
  reference: { icon: <User />, label: "Reference" },
};

const formatBudget = (value) =>
  value
    ? `₹ ${Number(value).toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })}`
    : "-";

export const ListPipelineTabs = ({ stage, searchKey = "companyName" }) => {
  const { leads, addLead, updateLead, deleteLead } = useLeadStore();
  const { showToast } = useToast();
  const [sorting, setSorting] = useState([]);
  const [viewTarget, setViewTarget] = useState(null);
  const [formState, setFormState] = useState({ open: false, item: null });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredLeads = useMemo(
    () => leads.filter((l) => l.pipelineStage === stage),
    [leads, stage],
  );

  const fields = useMemo(
    () => [
      { name: "name", label: "Contact Name", required: true },
      { name: "companyName", label: "Company Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", required: true },
      { name: "budget", label: "Budget (₹)", type: "number", defaultValue: 0 },
      { name: "location", label: "Location" },
      { name: "assignedTo", label: "Sales Person", required: true },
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
        name: "pipelineStage",
        label: "Pipeline Stage",
        type: "select",
        defaultValue: stage,
        options: [
          { value: "New Lead", label: "New Lead" },
          { value: "Qualified", label: "Qualified" },
          { value: "Proposal", label: "Proposal" },
          { value: "Won", label: "Won" },
          { value: "Lost", label: "Lost" },
        ],
      },
    ],
    [stage],
  );

  const columns = useMemo(
    () => [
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
      },
      {
        accessorKey: "companyName",
        header: ({ column }) => (
          <SortHeader column={column} title="Company Name" />
        ),
        cell: ({ row }) => (
          <AppNameColumnHeading onClick={() => setViewTarget(row.original)}>
            {row.original.companyName}
          </AppNameColumnHeading>
        ),
      },
      {
        accessorKey: "email",
        header: () => <span>Email</span>,
      },
      {
        accessorKey: "phone",
        header: () => <span>Phone</span>,
      },
      {
        accessorKey: "budget",
        header: () => <span>Budget</span>,
        cell: ({ row }) => (
          <span style={{ fontWeight: 600 }}>
            {formatBudget(row.original.budget)}
          </span>
        ),
      },
      {
        accessorKey: "location",
        header: () => <span>Location</span>,
      },
      {
        accessorKey: "assignedTo",
        header: ({ column }) => (
          <SortHeader column={column} title="Sales Person" />
        ),
        cell: ({ row }) => (
          <AppNameColumnHeading onClick={() => setViewTarget(row.original)}>
            {row.original.assignedTo}
          </AppNameColumnHeading>
        ),
      },
      {
        accessorKey: "source",
        header: ({ column }) => <SortHeader column={column} title="Source" />,
        cell: ({ row }) => {
          const rec = SOURCE_MAP[row.original.source] || SOURCE_MAP.reference;
          return (
            <AppSpanIconCover className={row.original.source}>
              {rec.icon}
              <p>{rec.label}</p>
            </AppSpanIconCover>
          );
        },
      },
      {
        accessorKey: "actions",
        header: "Action",
        cell: ({ row }) => (
          <div className="app_table_row_btns">
            <button
              className="app_table_view_btn"
              onClick={() => setViewTarget(row.original)}
              title="View details"
            >
              <View />
            </button>
            <button
              className="app_table_edit_btn"
              onClick={() => setFormState({ open: true, item: row.original })}
              title="Edit"
            >
              <Edit />
            </button>
            <button
              className="app_table_delete_btn"
              onClick={() => setDeleteTarget(row.original)}
              title="Delete"
            >
              <Delete />
            </button>
          </div>
        ),
      },
    ],
    [],
  );

  const handleSave = (values) => {
    if (formState.item) {
      updateLead(formState.item.id, values);
      showToast({
        type: "success",
        title: "Pipeline Lead updated",
        description: `${values.companyName} has been updated.`,
      });
    } else {
      addLead({ id: `L-${Date.now()}`, ...values });
      showToast({
        type: "success",
        title: "Pipeline Lead added",
        description: `${values.companyName} added to ${values.pipelineStage}.`,
      });
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteLead(deleteTarget.id);
    showToast({
      type: "success",
      title: "Pipeline Lead deleted",
      description: `${deleteTarget.companyName} has been removed.`,
    });
  };

  return (
    <>
      <DataTable
        columns={columns}
        data={filteredLeads}
        sorting={sorting}
        setSorting={setSorting}
        search={searchKey}
        pageSize={10}
        headerActions={
          <AddButton
            type="button"
            onClick={() => setFormState({ open: true, item: null })}
          >
            + Add Lead
          </AddButton>
        }
      />

      <PmsDetailsDrawer
        isOpen={Boolean(viewTarget)}
        item={viewTarget}
        itemLabel="Pipeline Lead"
        title={viewTarget?.companyName || viewTarget?.name}
        onClose={() => setViewTarget(null)}
        onEdit={(item) => setFormState({ open: true, item })}
        onDelete={(item) => setDeleteTarget(item)}
      />

      <PmsFormModal
        isOpen={formState.open}
        title={formState.item ? "Edit Pipeline Lead" : `Add ${stage} Lead`}
        fields={fields}
        initialValues={formState.item}
        submitLabel={formState.item ? "Update" : "Create"}
        onClose={() => setFormState({ open: false, item: null })}
        onSubmit={handleSave}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        itemLabel="Pipeline Lead"
        itemName={deleteTarget?.companyName || deleteTarget?.name}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
};
