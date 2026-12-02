import { useState, useMemo } from "react";
import styled from "styled-components";
import { DataTable } from "../../../shared/DataTable";
import { Button } from "../../../shared/Button";
import { useToast } from "../../../hooks/elem/useToast";
import { PmsFormModal } from "./PmsFormModal";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { PmsDetailsDrawer } from "./PmsDetailsDrawer";
import { fontSize } from "../../../styles/mixins";

const AddButton = styled(Button)`
  padding: 8px 14px;
  ${fontSize("12px")}
`;

export const PmsCrudTable = ({
  itemLabel = "Record",
  data = [],
  createColumns,
  searchKey = "name",
  fields = [],
  onAdd,
  onUpdate,
  onDelete,
  getItemName,
}) => {
  const { showToast } = useToast();
  const [sorting, setSorting] = useState([]);
  const [viewTarget, setViewTarget] = useState(null);
  const [formState, setFormState] = useState({ open: false, item: null });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const resolveName = (item) => {
    if (!item) return itemLabel;
    if (getItemName) return getItemName(item);
    return (
      item.name ||
      item.title ||
      item.label ||
      item.trackingCode ||
      item.invoiceNumber ||
      item.id
    );
  };

  const columns = useMemo(() => {
    const resolveItem = (itemOrId) =>
      typeof itemOrId === "object"
        ? itemOrId
        : data.find((d) => d.id === itemOrId);

    return createColumns({
      onView: (itemOrId) => {
        const item = resolveItem(itemOrId);
        if (item) setViewTarget(item);
      },
      onEdit: (itemOrId) => {
        const item = resolveItem(itemOrId);
        if (item) setFormState({ open: true, item });
      },
      onDelete: (itemOrId) => {
        const item = resolveItem(itemOrId);
        if (item) setDeleteTarget(item);
      },
    });
  }, [createColumns, data]);

  const handleSave = async (values) => {
    if (formState.item) {
      await onUpdate(formState.item.id, values);
      showToast({
        type: "success",
        title: `${itemLabel} updated`,
        description: `${resolveName({ ...formState.item, ...values })} has been updated.`,
      });
    } else {
      await onAdd(values);
      showToast({
        type: "success",
        title: `${itemLabel} added`,
        description: `${resolveName(values)} has been added.`,
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await onDelete(deleteTarget.id);
    showToast({
      type: "success",
      title: `${itemLabel} deleted`,
      description: `${resolveName(deleteTarget)} has been removed.`,
    });
  };

  return (
    <>
      <DataTable
        columns={columns}
        data={data}
        search={searchKey}
        sorting={sorting}
        setSorting={setSorting}
        pageSize={10}
        headerActions={
          fields.length > 0 ? (
            <AddButton
              type="button"
              onClick={() => setFormState({ open: true, item: null })}
            >
              + Add {itemLabel}
            </AddButton>
          ) : null
        }
      />

      <PmsDetailsDrawer
        isOpen={Boolean(viewTarget)}
        item={viewTarget}
        itemLabel={itemLabel}
        title={resolveName(viewTarget)}
        onClose={() => setViewTarget(null)}
        onEdit={(item) => setFormState({ open: true, item })}
        onDelete={(item) => setDeleteTarget(item)}
      />

      <PmsFormModal
        isOpen={formState.open}
        title={formState.item ? `Edit ${itemLabel}` : `Add ${itemLabel}`}
        fields={fields}
        initialValues={formState.item}
        submitLabel={formState.item ? "Update" : "Create"}
        onClose={() => setFormState({ open: false, item: null })}
        onSubmit={handleSave}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        itemLabel={itemLabel}
        itemName={resolveName(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
};
