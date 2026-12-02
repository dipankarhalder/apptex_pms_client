import { ErpManagePage } from "../erp/ErpManagePage";
import { Rreturn } from "../../../components/common/Icons";
import { paths } from "../../../config/paths";

export const ManageReturns = () => (
  <ErpManagePage
    title="Manage Product Returns"
    sectionLabel="Returns"
    sectionIcon={<Rreturn />}
    sectionPath={paths.return}
  />
);
