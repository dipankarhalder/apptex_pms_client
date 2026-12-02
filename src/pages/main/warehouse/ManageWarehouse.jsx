import { PmsManagePage } from "../pms/PmsManagePage";
import { Products } from "../../../components/common/Icons";
import { paths } from "../../../config/paths";

export const ManageWarehouse = () => (
  <PmsManagePage
    title="Manage Warehouses"
    sectionLabel="Warehouses"
    sectionIcon={<Products />}
    sectionPath={paths.warehouse}
  />
);
