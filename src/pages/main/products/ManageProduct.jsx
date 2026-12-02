import { ErpManagePage } from "../erp/ErpManagePage";
import { Products } from "../../../components/common/Icons";
import { paths } from "../../../config/paths";

export const ManageProduct = () => (
  <ErpManagePage
    title="Manage Products"
    sectionLabel="Products"
    sectionIcon={<Products />}
    sectionPath={paths.products}
  />
);
