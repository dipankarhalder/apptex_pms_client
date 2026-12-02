import { PmsPagesWithBreadcrumb } from "../pms/PmsPagesWithBreadcrumb";
import { Dashboard, StockSystem } from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";

export const InvtManagePage = ({
  title,
  sectionLabel,
  sectionIcon,
  sectionPath,
  children,
}) => {
  const { isUsername } = useAuthStore();
  const breadcrumbs = [
    {
      label: "Overview",
      icon: <Dashboard />,
      to: `/${isUsername}`,
    },
    {
      label: "Inventory",
      icon: <StockSystem />,
      to: `/${isUsername}/invt`,
    },
    {
      label: sectionLabel,
      icon: sectionIcon,
      to: `/${isUsername}/invt/${sectionPath}`,
    },
  ];

  return (
    <PmsPagesWithBreadcrumb title={title} breadcrumbs={breadcrumbs}>
      {children}
    </PmsPagesWithBreadcrumb>
  );
};
