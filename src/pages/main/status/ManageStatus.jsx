import { ErpManagePage } from "../erp/ErpManagePage";
import { Products } from "../../../components/common/Icons";
import { paths } from "../../../config/paths";

export const ManageStatus = () => (
  <ErpManagePage
    title="Manage Statuses"
    sectionLabel="Statuses"
    sectionIcon={<Products />}
    sectionPath={paths.status}
  />
);
