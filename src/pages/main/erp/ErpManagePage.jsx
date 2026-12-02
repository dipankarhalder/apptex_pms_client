import { PmsPagesWithBreadcrumb } from "../pms/PmsPagesWithBreadcrumb";
import { Dashboard, ErpSystem } from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";

export const ErpManagePage = ({
  title,
  sectionLabel,
  sectionIcon,
  sectionPath,
  children,
}) => {
  const { isUsername } = useAuthStore();
  const breadcrumbs = [
    {
      label: "Dashboard",
      icon: <Dashboard />,
      to: `/${isUsername}`,
    },
    {
      label: "ERP",
      icon: <ErpSystem />,
      to: `/${isUsername}/erp`,
    },
    {
      label: sectionLabel,
      icon: sectionIcon,
      to: `/${isUsername}/erp/${sectionPath}`,
    },
  ];

  return (
    <PmsPagesWithBreadcrumb title={title} breadcrumbs={breadcrumbs}>
      {children}
    </PmsPagesWithBreadcrumb>
  );
};
