import { useEffect, useState } from "react";
import { Outlet, Navigate, useMatches } from "react-router-dom";
import { paths } from "../config/paths";
import { AdminSidebar } from "../components/mainsidebar/AdminSidebar";
import { AddInitPop } from "../components/addForms/AddInitPop";
import { useAuthStore } from "../store/authStore";
import { useCompanyStore } from "../store/companyStore";
import { useWarehouseStore } from "../store/warehouseStore";
import { useStatusStore } from "../store/statusStore";
import { useProductStore } from "../store/productStore";

import { useAdminMenus } from "../hooks/nav/useMainMenus";
import { useCmsMenus } from "../hooks/nav/useCmsMenus";
import { useErpMenus } from "../hooks/nav/useErpMenus";
import { useInvtMenus } from "../hooks/nav/useInvtMenus";
import { usePmsMenus } from "../hooks/nav/usePmsMenus";
import { useHrMenus } from "../hooks/nav/useHrMenus";

import {
  AppAuthCover,
  AppBgTopRightSection,
  AppBgTopSection,
  AppMainContextCover,
  AppInsideContentCover,
} from "./style";

const MODULE_CONFIG = {
  admin: {
    title: "Overview",
    useMenus: useAdminMenus,
  },
  cms: {
    title: "CRM - Customer Relationship Management",
    useMenus: useCmsMenus,
    showInitPopup: true,
  },
  erp: {
    title: "ERP - Enterprise Resource Planning",
    useMenus: useErpMenus,
  },
  invt: {
    title: "Stock and Inventory",
    useMenus: useInvtMenus,
  },
  pms: {
    title: "PMS - Project Management System",
    useMenus: usePmsMenus,
  },
  hr: {
    title: "HR - Human Resources",
    useMenus: useHrMenus,
  },
};

export const AppLayout = () => {
  const matches = useMatches();
  const [initPopDismissed, setInitPopDismissed] = useState(false);
  const { accessToken, isAuthChecked } = useAuthStore();
  const companyInfo = useCompanyStore((state) => state.companyInfo);
  const companyFetched = useCompanyStore((state) => state.hasFetched);
  const fetchCompanies = useCompanyStore((state) => state.fetchCompanies);
  const warehouseList = useWarehouseStore((state) => state.warehouseList);
  const warehouseFetched = useWarehouseStore((state) => state.hasFetched);
  const fetchWarehouses = useWarehouseStore((state) => state.fetchWarehouses);
  const fetchStatuses = useStatusStore((state) => state.fetchStatuses);
  const fetchProducts = useProductStore((state) => state.fetchProducts);

  useEffect(() => {
    if (!accessToken) return;
    fetchCompanies();
    fetchWarehouses();
    fetchStatuses();
    fetchProducts();
  }, [accessToken, fetchCompanies, fetchWarehouses, fetchStatuses, fetchProducts]);

  const moduleKey = matches.find((m) => m.handle?.module)?.handle.module;
  const moduleConfig = MODULE_CONFIG[moduleKey] ?? {};
  const menuItems = moduleConfig.useMenus ? moduleConfig.useMenus() : [];

  if (!isAuthChecked) return <div>Checking session...</div>;
  if (!accessToken) {
    return <Navigate to={paths.verifiEmail} replace />;
  }

  const needsInitPop =
    moduleConfig.showInitPopup &&
    !initPopDismissed &&
    companyFetched &&
    warehouseFetched &&
    companyInfo.length === 0 &&
    warehouseList.length === 0;

  return (
    <AppAuthCover>
      <AppBgTopRightSection />
      <AdminSidebar menuItems={menuItems} />

      <AppMainContextCover>
        <p>{moduleConfig.title}</p>
        <AppInsideContentCover>
          <Outlet />
        </AppInsideContentCover>
      </AppMainContextCover>

      {needsInitPop && (
        <AddInitPop onClose={() => setInitPopDismissed(true)} />
      )}
      <AppBgTopSection />
    </AppAuthCover>
  );
};
