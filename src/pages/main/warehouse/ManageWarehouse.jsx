import { InvtManagePage } from "../invt/InvtManagePage";
import { Companies } from "../../../components/common/Icons";
import { paths } from "../../../config/paths";

export const ManageWarehouse = () => (
  <InvtManagePage
    title="Manage Warehouses"
    sectionLabel="Warehouses"
    sectionIcon={<Companies />}
    sectionPath={paths.warehouse}
  />
);
