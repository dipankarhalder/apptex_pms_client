import { PmsPagesWithBreadcrumb } from "./PmsPagesWithBreadcrumb";
import { Dashboard, ProjectManage } from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";

export const PmsManagePage = ({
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
      label: "PMS",
      icon: <ProjectManage />,
      to: `/${isUsername}/pms`,
    },
    {
      label: sectionLabel,
      icon: sectionIcon,
      to: `/${isUsername}/pms/${sectionPath}`,
    },
  ];

  return (
    <PmsPagesWithBreadcrumb title={title} breadcrumbs={breadcrumbs}>
      {children}
    </PmsPagesWithBreadcrumb>
  );
};
