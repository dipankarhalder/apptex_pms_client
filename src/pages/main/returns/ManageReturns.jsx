import { InvtManagePage } from "../invt/InvtManagePage";
import { Rreturn } from "../../../components/common/Icons";
import { paths } from "../../../config/paths";

export const ManageReturns = () => (
  <InvtManagePage
    title="Manage Returns & Waste"
    sectionLabel="Returns & Waste"
    sectionIcon={<Rreturn />}
    sectionPath={paths.return}
  />
);
