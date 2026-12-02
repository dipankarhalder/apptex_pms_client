import { PmsManagePage } from "../pms/PmsManagePage";
import { Companies } from "../../../components/common/Icons";
import { paths } from "../../../config/paths";

export const ManageCompany = () => (
  <PmsManagePage
    title="Manage Companies"
    sectionLabel="Companies"
    sectionIcon={<Companies />}
    sectionPath={paths.company}
  />
);
