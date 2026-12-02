import { useEffect } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import { paths } from "../config/paths";
import { Rreturn } from "../components/common/Icons";
import { useAuthStore } from "../store/authStore";

import { AuthLayout } from "../layout/AuthLayout";
import { AppLayout } from "../layout/AppLayout";

import { ErrorPage } from "../pages/common/Error";
import { VerifyEmailPage } from "../pages/auth/VerifyEmail";
import { LoginPage } from "../pages/auth/Login";
import { RegisterPage } from "../pages/auth/Register";

import { DashboardPage } from "../pages/main/Dashboard";
import { AdminManagePage } from "../pages/main/system/AdminManagePage";
import { SYSTEM_CONFIG } from "../pages/main/system/systemConfigs";
import { ManageCompany } from "../pages/main/company/ManageCompany";
import { ListCompanies } from "../pages/main/company/ListCompanies";
import { ManageStatus } from "../pages/main/status/ManageStatus";
import { ListStatuses } from "../pages/main/status/ListStatuses";
import { ManageWarehouse } from "../pages/main/warehouse/ManageWarehouse";
import { ListWarehouses } from "../pages/main/warehouse/ListWarehouses";
import { ManageProduct } from "../pages/main/products/ManageProduct";
import { ListProducts } from "../pages/main/products/ListProducts";
import { ManageReturns } from "../pages/main/returns/ManageReturns";
import { ListReturns } from "../pages/main/returns/ListReturns";

import { PMS_CONFIG } from "../pages/main/pms/pmsConfigs";
import { PmsDashboard } from "../pages/main/pms/PmsDashboard";
import { PmsManagePage } from "../pages/main/pms/PmsManagePage";
import { PmsListPages } from "../pages/main/pms/PmsListPages";
import {
  PmsPreferencesPage,
  PmsSettingsPage,
  PmsSubscriptionPage,
  PmsProfilePage,
} from "../pages/main/pms/PmsSystemPages";

import { ERP_CONFIG } from "../pages/main/erp/erpConfigs";
import { ErpDashboard } from "../pages/main/erp/ErpDashboard";
import { ErpManagePage } from "../pages/main/erp/ErpManagePage";

import { CRM_CONFIG } from "../pages/main/crm/crmConfigs";
import { CrmDashboard } from "../pages/main/crm/CrmDashboard";
import { CrmManagePage } from "../pages/main/crm/CrmManagePage";
import { CrmListPages } from "../pages/main/crm/CrmListPages";

import { HR_CONFIG } from "../pages/main/hr/hrConfig";
import { HrDashboard } from "../pages/main/hr/HrDashboard";
import { HrManagePage } from "../pages/main/hr/HrManagePage";
import { HrListPages } from "../pages/main/hr/HrListPages";

import { INVT_CONFIG } from "../pages/main/invt/invtConfigs";
import { InvtDashboard } from "../pages/main/invt/InvtDashboard";
import { InvtManagePage } from "../pages/main/invt/InvtManagePage";

import { ListPipelineNavigate } from "../pages/main/crm/pipeline/ListPipelineNavigate";
import { ListPipelineTabs } from "../pages/main/crm/pipeline/ListPipelineTabs";
import { ManageSettings } from "../pages/main/crm/settings/ManageSettings";
import { ListSettings } from "../pages/main/crm/settings/ListSettings";

const buildConfigRoutes = (configObj, ManageComp, ListComp) =>
  Object.values(configObj).map(
    ({
      path,
      title,
      sectionLabel,
      icon,
      useStore,
      createColumns,
      searchKey,
      dataKey,
      itemLabel,
      fields,
    }) => ({
      path,
      element: (
        <ManageComp
          title={title}
          sectionLabel={sectionLabel}
          sectionIcon={icon}
          sectionPath={path}
        />
      ),
      children: [
        {
          index: true,
          element: (
            <ListComp
              useStore={useStore}
              createColumns={createColumns}
              searchKey={searchKey}
              dataKey={dataKey}
              itemLabel={itemLabel}
              fields={fields}
            />
          ),
        },
      ],
    }),
  );

const router = createBrowserRouter([
  {
    path: paths.verifiEmail,
    element: <AuthLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <VerifyEmailPage /> },
      { path: paths.login, element: <LoginPage /> },
      { path: paths.register, element: <RegisterPage /> },
    ],
  },

  // ADMIN & GLOBAL SYSTEM OPTIONS (/:username)
  {
    path: paths.admin,
    element: <AppLayout />,
    handle: { module: "admin" },
    children: [
      { index: true, element: <DashboardPage /> },
      ...buildConfigRoutes(SYSTEM_CONFIG, AdminManagePage, PmsListPages),
      { path: paths.preferences, element: <PmsPreferencesPage /> },
      { path: paths.settings, element: <PmsSettingsPage /> },
      { path: paths.subscription, element: <PmsSubscriptionPage /> },
      { path: paths.profile, element: <PmsProfilePage /> },
    ],
  },

  // ERP (/:username/erp)
  {
    path: paths.erp,
    element: <AppLayout />,
    handle: { module: "erp" },
    children: [
      { index: true, element: <ErpDashboard /> },
      {
        path: paths.status,
        element: <ManageStatus />,
        children: [{ index: true, element: <ListStatuses /> }],
      },
      ...buildConfigRoutes(ERP_CONFIG, ErpManagePage, PmsListPages),
    ],
  },

  // PMS (/:username/pms)
  {
    path: paths.pms,
    element: <AppLayout />,
    handle: { module: "pms" },
    children: [
      { index: true, element: <PmsDashboard /> },
      {
        path: paths.company,
        element: <ManageCompany />,
        children: [{ index: true, element: <ListCompanies /> }],
      },
      ...buildConfigRoutes(PMS_CONFIG, PmsManagePage, PmsListPages),
    ],
  },

  // CMS / CRM (/:username/cms)
  {
    path: paths.cms,
    element: <AppLayout />,
    handle: { module: "cms" },
    children: [
      { index: true, element: <CrmDashboard /> },
      ...buildConfigRoutes(CRM_CONFIG, CrmManagePage, CrmListPages),
      {
        path: paths.pipeline,
        element: (
          <CrmManagePage
            title="Manage Sales Pipelines"
            sectionLabel="Sales Pipelines"
            sectionIcon={<Rreturn />}
            sectionPath={paths.pipeline}
          />
        ),
        children: [
          {
            element: <ListPipelineNavigate />,
            children: [
              { index: true, element: <ListPipelineTabs stage="New Lead" /> },
              {
                path: paths.pipelineQualified,
                element: <ListPipelineTabs stage="Qualified" />,
              },
              {
                path: paths.pipelineProposal,
                element: <ListPipelineTabs stage="Proposal" />,
              },
              {
                path: paths.pipelineWon,
                element: <ListPipelineTabs stage="Won" />,
              },
              {
                path: paths.pipelineLost,
                element: <ListPipelineTabs stage="Lost" />,
              },
            ],
          },
        ],
      },
      {
        path: paths.crmsettings,
        element: <ManageSettings />,
        children: [{ index: true, element: <ListSettings /> }],
      },
    ],
  },

  // INVENTORY (/:username/invt)
  {
    path: paths.invt,
    element: <AppLayout />,
    handle: { module: "invt" },
    children: [
      { index: true, element: <InvtDashboard /> },
      {
        path: paths.products,
        element: <ManageProduct />,
        children: [{ index: true, element: <ListProducts /> }],
      },
      {
        path: paths.warehouse,
        element: <ManageWarehouse />,
        children: [{ index: true, element: <ListWarehouses /> }],
      },
      {
        path: paths.return,
        element: <ManageReturns />,
        children: [{ index: true, element: <ListReturns /> }],
      },
      ...buildConfigRoutes(INVT_CONFIG, InvtManagePage, PmsListPages),
    ],
  },

  // HR (/:username/hr)
  {
    path: paths.hr,
    element: <AppLayout />,
    handle: { module: "hr" },
    children: [
      { index: true, element: <HrDashboard /> },
      ...buildConfigRoutes(HR_CONFIG, HrManagePage, HrListPages),
    ],
  },
]);

export function AppRoute() {
  const initAuth = useAuthStore((state) => state.initAuth);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  return <RouterProvider router={router} />;
}
