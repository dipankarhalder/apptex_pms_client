import { useState, useMemo } from "react";
import styled from "styled-components";
import { DataTable } from "../../../shared/DataTable";
import { Button } from "../../../shared/Button";
import { useToast } from "../../../hooks/elem/useToast";
import { PmsFormModal } from "../pms/PmsFormModal";
import { ConfirmDeleteModal } from "../pms/ConfirmDeleteModal";
import { PmsDetailsDrawer } from "../pms/PmsDetailsDrawer";
import { fontSize } from "../../../styles/mixins";

const AddButton = styled(Button)`
  padding: 8px 14px;
  ${fontSize("12px")}
`;

const getRowId = (row) =>
  row?.id || row?.invoiceId || row?.employeeId || row?.jobInfo?.employeeId || row?.date;

const getRowName = (row, fallback) =>
  row?.name ||
  row?.title ||
  row?.companyName ||
  row?.clientName ||
  row?.shiftName ||
  row?.employeeName ||
  row?.policyNumber ||
  row?.uanNumber ||
  getRowId(row) ||
  fallback;

export const CrmListPages = ({
  useStore,
  createColumns,
  searchKey,
  dataKey,
  itemLabel = "Record",
  fields = [],
}) => {
  const store = useStore();
  const { showToast } = useToast();
  const [sorting, setSorting] = useState([]);
  const [viewTarget, setViewTarget] = useState(null);
  const [formState, setFormState] = useState({ open: false, item: null });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const rawData = store[dataKey];
  const data = useMemo(() => rawData || [], [rawData]);

  const addFn =
    store.add ||
    store.addLead ||
    store.addCustomer ||
    store.addBilling ||
    store.addReport;
  const updateFn =
    store.update ||
    store.updateLead ||
    store.updateCustomer ||
    store.updateBilling ||
    store.updateReport;
  const deleteFn =
    store.remove ||
    store.deleteLead ||
    store.deleteCustomer ||
    store.deleteBilling ||
    store.deleteReport;

  const columns = useMemo(() => {
    const findItem = (itemOrId) =>
      typeof itemOrId === "object"
        ? itemOrId
        : data.find((d) => getRowId(d) === itemOrId);

    return createColumns({
      onView: (itemOrId) => {
        const item = findItem(itemOrId);
        if (item) setViewTarget(item);
      },
      onEdit: (itemOrId) => {
        const item = findItem(itemOrId);
        if (!item) return;
        if (fields.length > 0 && updateFn) {
          setFormState({ open: true, item });
        } else {
          setViewTarget(item);
        }
      },
      onDelete: (itemOrId) => {
        const item = findItem(itemOrId);
        if (item) setDeleteTarget(item);
      },
    });
  }, [createColumns, data, fields.length, updateFn]);

  const handleSave = (values) => {
    if (formState.item && updateFn) {
      updateFn(getRowId(formState.item), values);
      showToast({
        type: "success",
        title: `${itemLabel} updated`,
        description: `${getRowName(values, itemLabel)} has been updated.`,
      });
    } else if (addFn) {
      addFn({ id: `${itemLabel.slice(0, 3).toUpperCase()}-${Date.now()}`, ...values });
      showToast({
        type: "success",
        title: `${itemLabel} added`,
        description: `${getRowName(values, itemLabel)} has been added.`,
      });
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget || !deleteFn) return;
    deleteFn(getRowId(deleteTarget));
    showToast({
      type: "success",
      title: `${itemLabel} deleted`,
      description: `${getRowName(deleteTarget, itemLabel)} has been removed.`,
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
          fields.length > 0 && addFn ? (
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
        title={getRowName(viewTarget, itemLabel)}
        onClose={() => setViewTarget(null)}
        onEdit={
          fields.length > 0 && updateFn
            ? (item) => setFormState({ open: true, item })
            : undefined
        }
        onDelete={deleteFn ? (item) => setDeleteTarget(item) : undefined}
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
        itemName={getRowName(deleteTarget, itemLabel)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
};
