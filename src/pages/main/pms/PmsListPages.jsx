import { PmsCrudTable } from "./PmsCrudTable";

export const PmsListPages = ({
  useStore,
  createColumns,
  searchKey = "name",
  dataKey = "items",
  itemLabel = "Record",
  fields = [],
}) => {
  const store = useStore();
  const data = store[dataKey] || [];

  return (
    <PmsCrudTable
      itemLabel={itemLabel}
      data={data}
      createColumns={createColumns}
      searchKey={searchKey}
      fields={fields}
      onAdd={store.add}
      onUpdate={store.update}
      onDelete={store.remove}
    />
  );
};
