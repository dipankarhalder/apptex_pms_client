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
  row?.id ||
  row?.employeeId ||
  row?.jobInfo?.employeeId ||
  row?.date ||
  row?.name;

const getRowName = (row, fallback) => {
  if (!row) return fallback;
  if (row.personalInfo) {
    return `${row.personalInfo.firstName || ""} ${row.personalInfo.lastName || ""}`.trim();
  }
  return (
    row.name ||
    row.title ||
    row.shiftName ||
    row.employeeName ||
    row.policyNumber ||
    row.uanNumber ||
    getRowId(row) ||
    fallback
  );
};

const flattenForForm = (row) => {
  if (!row) return null;
  return {
    ...row,
    firstName: row.personalInfo?.firstName ?? row.firstName,
    lastName: row.personalInfo?.lastName ?? row.lastName,
    email: row.personalInfo?.contact?.email ?? row.email,
    phone: row.personalInfo?.contact?.phone ?? row.phone,
    employeeId: row.jobInfo?.employeeId ?? row.employeeId,
    department: row.jobInfo?.department ?? row.department,
    position: row.jobInfo?.position ?? row.position,
    employmentType: row.jobInfo?.employmentType ?? row.employmentType,
    salary: row.jobInfo?.salary ?? row.salary,
    shiftType: row.shiftInfo?.shiftType ?? row.shiftType,
    attendance: row.performance?.attendance ?? row.attendance,
    present: row.summary?.present ?? row.present,
    leave: row.summary?.leave ?? row.leave,
    absent: row.summary?.absent ?? row.absent,
  };
};

export const HrListPages = ({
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
    store.addHoliday ||
    store.addEmployee ||
    store.addSalary ||
    store.addAttendanceRecord ||
    store.addOnboardingRecord ||
    store.addOffboardingRecord;
  const updateFn =
    store.update ||
    store.updateHoliday ||
    store.updateEmployee ||
    store.updateSalary ||
    store.updateAttendanceRecord ||
    store.updateOnboardingRecord ||
    store.updateOffboardingRecord;
  const deleteFn =
    store.remove ||
    store.deleteHoliday ||
    store.deleteEmployee ||
    store.deleteSalary ||
    store.deleteAttendanceRecord ||
    store.deleteOnboardingRecord ||
    store.deleteOffboardingRecord;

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
      addFn(values);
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
        initialValues={flattenForForm(formState.item)}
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
