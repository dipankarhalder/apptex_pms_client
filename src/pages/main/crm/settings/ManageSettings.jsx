import { CrmManagePage } from "../CrmManagePage";
import { Settings } from "../../../../components/common/Icons";
import { paths } from "../../../../config/paths";

export const ManageSettings = () => (
  <CrmManagePage
    title="CRM Settings"
    sectionLabel="Settings"
    sectionIcon={<Settings />}
    sectionPath={paths.crmsettings}
  />
);
