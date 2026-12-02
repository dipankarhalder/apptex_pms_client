import { InvtManagePage } from "../invt/InvtManagePage";
import { Products } from "../../../components/common/Icons";
import { paths } from "../../../config/paths";

export const ManageProduct = () => (
  <InvtManagePage
    title="Manage Products"
    sectionLabel="Products"
    sectionIcon={<Products />}
    sectionPath={paths.products}
  />
);
