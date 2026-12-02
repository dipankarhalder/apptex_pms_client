import { PmsPagesWithBreadcrumb } from "../pms/PmsPagesWithBreadcrumb";
import { Dashboard } from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";

export const AdminManagePage = ({
  title,
  sectionLabel,
  sectionIcon,
  sectionPath,
  children,
}) => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}`;

  const breadcrumbs = [
    {
      label: "Overview",
      icon: <Dashboard />,
      to: base,
    },
    {
      label: sectionLabel,
      icon: sectionIcon,
      to: `${base}/${sectionPath}`,
    },
  ];

  return (
    <PmsPagesWithBreadcrumb title={title} breadcrumbs={breadcrumbs}>
      {children}
    </PmsPagesWithBreadcrumb>
  );
};
