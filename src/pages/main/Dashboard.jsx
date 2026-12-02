import { useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import moment from "moment";
import { PmsPagesWithBreadcrumb } from "./pms/PmsPagesWithBreadcrumb";
import {
  AreaLineChart,
  GroupedBarChart,
  MultiLineChart,
  FunnelChart,
  PieDonutChart,
  HorizontalBarChart,
  BubbleChart,
  RadialGaugeCluster,
} from "./pms/PmsCharts";
import {
  DashboardWrap,
  ModuleBanner,
  TwoOneGrid,
  EqualColGrid,
  ThreeColGrid,
  Panel,
  PanelHeader,
  SeriesLegend,
  FeedList,
  FeedItem,
  MiniBadge,
  IconBox,
  formatCompactINR,
} from "./pms/DashboardStyles";
import {
  Dashboard,
  ProjectManage,
  CustomerSystem,
  ErpSystem,
  Teams,
  StockSystem,
} from "../../components/common/Icons";
import { useAuthStore } from "../../store/authStore";
import { useCompanyStore } from "../../store/companyStore";
import { useProductStore } from "../../store/productStore";
import { useWarehouseStore } from "../../store/warehouseStore";
import {
  usePmsProjectStore,
  usePmsTaskStore,
  usePmsInvoiceStore,
  usePmsMilestoneStore,
  usePmsRiskStore,
  usePmsTrackingStore,
  usePmsVendorStore,
  usePmsNotificationStore,
} from "../../store/pms/pmsStores";
import { useLeadStore } from "../../store/crm/leadStore";
import { useCustomerStore } from "../../store/crm/customerStore";
import { useBillingStore } from "../../store/crm/billingStore";
import {
  useCrmQuotationStore,
  useCrmTicketStore,
} from "../../store/crm/crmExtraStores";
import {
  useErpPurchaseOrderStore,
  useErpSalesOrderStore,
  useErpQcStore,
} from "../../store/erp/erpStores";
import {
  useInvtGrnStore,
  useInvtDispatchStore,
} from "../../store/invt/invtStores";
import { useEmployeeStore } from "../../store/hr/employeeStore";
import { useSalaryStore } from "../../store/hr/salaryStore";
import { useOnboardingStore } from "../../store/hr/onboardingStore";
import {
  useHrReviewStore,
  useHrRecruitmentStore,
} from "../../store/hr/hrExtraStores";
import { paths } from "../../config/paths";
import { fontSize, fontWeight } from "../../styles/mixins";

const ModuleStripGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 1280px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

const ModuleInteractiveCard = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border: 1.5px solid
    ${({ $active, $accent, theme }) =>
      $active ? $accent : theme.colors.gray90};
  border-radius: 10px;
  padding: 15px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    border-color 0.18s ease;
  box-shadow: ${({ $active, theme }) =>
    $active ? "0 8px 20px rgba(15, 23, 42, 0.08)" : theme.colors.shadow2};

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${({ $accent }) => $accent};
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
  }

  .card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .mod-title {
    display: flex;
    flex-direction: column;
    gap: 2px;

    strong {
      ${fontSize("13px")}
      ${fontWeight("700")}
      color: ${({ theme }) => theme.colors.heading};
    }

    span {
      ${fontSize("11px")}
      color: ${({ theme }) => theme.colors.gray50};
    }
  }

  .card-metric {
    ${fontSize("20px")}
    ${fontWeight("700")}
    color: ${({ theme }) => theme.colors.heading};
  }

  .card-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding-top: 8px;
    border-top: 1px solid ${({ theme }) => theme.colors.gray100};
    ${fontSize("11px")}
    ${fontWeight("600")}

    span {
      color: ${({ theme }) => theme.colors.gray50};
    }

    a {
      color: ${({ $accent }) => $accent};
      text-decoration: underline;
    }
  }
`;

const TabBar = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: ${({ theme }) => theme.colors.sidebar};
  padding: 4px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.gray90};
  flex-wrap: wrap;
`;

const TabPill = styled.button`
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  ${fontSize("11.5px")}
  ${fontWeight("600")}
  background: ${({ $active, theme }) =>
    $active ? theme.colors.white : "transparent"};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.blue30 : theme.colors.gray40};
  box-shadow: ${({ $active, theme }) =>
    $active ? theme.colors.shadow2 : "none"};
  transition: all 0.16s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.blue30};
  }
`;

const SpotStatRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;

  .spot-box {
    background: ${({ theme }) => theme.colors.sidebar};
    border: 1px solid ${({ theme }) => theme.colors.gray90};
    border-radius: 8px;
    padding: 8px 10px;
    display: flex;
    flex-direction: column;
    gap: 2px;

    strong {
      ${fontSize("14px")}
      ${fontWeight("700")}
      color: ${({ theme }) => theme.colors.heading};
    }

    span {
      ${fontSize("10.5px")}
      color: ${({ theme }) => theme.colors.gray50};
    }
  }
`;

const QuickLinkRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  a {
    padding: 5px 10px;
    border-radius: 6px;
    background: ${({ theme }) => theme.colors.sidebar};
    border: 1px solid ${({ theme }) => theme.colors.gray90};
    ${fontSize("11.5px")}
    ${fontWeight("600")}
    color: ${({ theme }) => theme.colors.blue30};
    text-decoration: none;

    &:hover {
      border-color: ${({ theme }) => theme.colors.blue30};
      background: ${({ theme }) => theme.colors.blue100};
    }
  }
`;

export const DashboardPage = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}`;

  const [selectedMod, setSelectedMod] = useState("pms");
  const [execView, setExecView] = useState("financials");

  // PMS stores
  const companies = useCompanyStore((s) => s.companyInfo);
  const projects = usePmsProjectStore((s) => s.items);
  const tasks = usePmsTaskStore((s) => s.items);
  const invoices = usePmsInvoiceStore((s) => s.items);
  const milestones = usePmsMilestoneStore((s) => s.items);
  const risks = usePmsRiskStore((s) => s.items);
  const notifications = usePmsNotificationStore((s) => s.items);

  // CRM stores
  const leads = useLeadStore((s) => s.leads);
  const customers = useCustomerStore((s) => s.customers);
  const billings = useBillingStore((s) => s.billings);
  const quotations = useCrmQuotationStore((s) => s.items);
  const tickets = useCrmTicketStore((s) => s.items);

  // ERP stores
  const vendors = usePmsVendorStore((s) => s.items);
  const trackings = usePmsTrackingStore((s) => s.items);
  const purchaseOrders = useErpPurchaseOrderStore((s) => s.items);
  const salesOrders = useErpSalesOrderStore((s) => s.items);
  const qcChecks = useErpQcStore((s) => s.items);

  // Inventory stores
  const products = useProductStore((s) => s.productInfo);
  const warehouses = useWarehouseStore((s) => s.warehouseList);
  const grns = useInvtGrnStore((s) => s.items);
  const dispatches = useInvtDispatchStore((s) => s.items);

  // HR stores
  const employees = useEmployeeStore((s) => s.employees);
  const salaries = useSalaryStore((s) => s.salaries);
  const onboardingList = useOnboardingStore((s) => s.onboardingList);
  const reviews = useHrReviewStore((s) => s.items);
  const jobs = useHrRecruitmentStore((s) => s.items);

  // Aggregate values across all 5 modules
  const pmsBudgetTotal = projects.reduce((s, p) => s + Number(p.budget || 0), 0);
  const pmsInvoicedTotal = invoices.reduce(
    (s, i) => s + Number(i.amount || 0),
    0,
  );
  const pmsPaidTotal = invoices
    .filter((i) => i.status === "Paid")
    .reduce((s, i) => s + Number(i.amount || 0), 0);
  const pmsTaskDonePct = tasks.length
    ? Math.round(
        (tasks.filter((t) => t.status === "Completed").length / tasks.length) *
          100,
      )
    : 0;

  const crmPipelineTotal = leads.reduce(
    (s, l) => s + Number(l.budget || 0),
    0,
  );
  const crmBillingTotal = billings.reduce(
    (s, b) => s + Number(b.totalAmount || 0),
    0,
  );
  const crmWonCount = leads.filter((l) => l.pipelineStage === "Won").length;
  const crmWinPct = leads.length
    ? Math.round((crmWonCount / leads.length) * 100)
    : 0;

  const erpPoTotal = purchaseOrders.reduce(
    (s, p) => s + Number(p.totalAmount || p.amount || 0),
    0,
  );
  const erpSoTotal = salesOrders.reduce(
    (s, p) => s + Number(p.orderValue || p.amount || 0),
    0,
  );
  const qcPassPct = qcChecks.length
    ? Math.round(
        (qcChecks.filter((q) => q.status === "Passed").length /
          qcChecks.length) *
          100,
      )
    : 0;

  const invtStockValue = products.reduce(
    (s, p) => s + Number(p.stockQuantity || 0) * Number(p.costPrice || 0),
    0,
  );
  const invtUnits = products.reduce(
    (s, p) => s + Number(p.stockQuantity || 0),
    0,
  );
  const grnVerifiedPct = grns.length
    ? Math.round(
        (grns.filter((g) => g.status === "Verified").length / grns.length) *
          100,
      )
    : 0;

  const hrNetPayroll = salaries.reduce(
    (s, sal) => s + Number(sal.netSalary || 0),
    0,
  );
  const hrGrossPayroll = salaries.reduce(
    (s, sal) => s + Number(sal.grossSalary || 0),
    0,
  );
  const hrProdAvg = reviews.length
    ? Math.round(
        reviews.reduce((s, r) => s + Number(r.productivityScore || 0), 0) /
          reviews.length,
      )
    : 85;

  const grandEnterpriseValue =
    pmsBudgetTotal + crmPipelineTotal + erpSoTotal + invtStockValue;

  const totalRecords =
    projects.length +
    tasks.length +
    leads.length +
    customers.length +
    purchaseOrders.length +
    salesOrders.length +
    products.length +
    grns.length +
    employees.length;

  // 5 interactive module definitions
  const MODULES = [
    {
      key: "pms",
      name: "PMS",
      subtitle: "Projects & Milestones",
      accent: "#1d4ed8",
      bg: "#dbeafe",
      icon: ProjectManage,
      metric: formatCompactINR(pmsBudgetTotal),
      health: `${pmsTaskDonePct}% tasks`,
      to: `${base}/pms`,
      stats: [
        { label: "Projects", value: projects.length },
        { label: "Milestones", value: milestones.length },
        { label: "Risks Open", value: risks.length },
      ],
      quickLinks: [
        { label: "Projects", to: `${base}/pms/${paths.projects}` },
        { label: "Milestones", to: `${base}/pms/${paths.milestones}` },
        { label: "Risks", to: `${base}/pms/${paths.risks}` },
      ],
      chartData: projects.slice(0, 4).map((p, i) => ({
        label: p.name,
        value: Number(p.budget || 0),
        extra: `${p.progress ?? 50}%`,
        color: ["#1d4ed8", "#0d71ec", "#078029", "#8a38ba"][i % 4],
      })),
      formatVal: formatCompactINR,
    },
    {
      key: "cms",
      name: "CRM",
      subtitle: "Leads, Deals & Desk",
      accent: "#7c3aed",
      bg: "#ede9fe",
      icon: CustomerSystem,
      metric: formatCompactINR(crmPipelineTotal),
      health: `${crmWinPct}% won`,
      to: `${base}/cms`,
      stats: [
        { label: "Leads", value: leads.length },
        { label: "Quotes", value: quotations.length },
        { label: "Tickets", value: tickets.length },
      ],
      quickLinks: [
        { label: "Pipeline", to: `${base}/cms/${paths.pipeline}` },
        { label: "Quotations", to: `${base}/cms/${paths.crmQuotations}` },
        { label: "Tickets", to: `${base}/cms/${paths.crmTickets}` },
      ],
      chartData: ["New Lead", "Qualified", "Proposal", "Won"].map((st, i) => ({
        label: st,
        value: leads
          .filter((l) => l.pipelineStage === st)
          .reduce((sum, l) => sum + Number(l.budget || 0), 0),
        color: ["#4f46e5", "#0d71ec", "#8a38ba", "#078029"][i],
      })),
      formatVal: formatCompactINR,
    },
    {
      key: "erp",
      name: "ERP",
      subtitle: "Procurement & QC",
      accent: "#0f7a82",
      bg: "#ccfbf1",
      icon: ErpSystem,
      metric: formatCompactINR(erpPoTotal + erpSoTotal),
      health: `${qcPassPct}% QC pass`,
      to: `${base}/erp`,
      stats: [
        { label: "Purchase Orders", value: purchaseOrders.length },
        { label: "Sales Orders", value: salesOrders.length },
        { label: "QC Inspections", value: qcChecks.length },
      ],
      quickLinks: [
        { label: "Quality Control", to: `${base}/erp/${paths.qualityControl}` },
        { label: "Purchase Orders", to: `${base}/erp/${paths.purchaseOrders}` },
        { label: "Settlements", to: `${base}/erp/${paths.settlements}` },
      ],
      chartData: [
        { label: "Purchase Orders", value: erpPoTotal, color: "#0d59c3" },
        { label: "Sales Orders", value: erpSoTotal, color: "#078029" },
        { label: "Vendors", value: vendors.length * 1000000, color: "#0f7a82" },
      ],
      formatVal: formatCompactINR,
    },
    {
      key: "invt",
      name: "Inventory",
      subtitle: "Warehouse & Stock",
      accent: "#059669",
      bg: "#d1fae5",
      icon: StockSystem,
      metric: formatCompactINR(invtStockValue),
      health: `${grnVerifiedPct}% GRN`,
      to: `${base}/invt`,
      stats: [
        { label: "SKUs", value: products.length },
        { label: "GRNs", value: grns.length },
        { label: "Dispatches", value: dispatches.length },
      ],
      quickLinks: [
        { label: "GRN Receiving", to: `${base}/invt/${paths.grn}` },
        { label: "Dispatch", to: `${base}/invt/${paths.dispatch}` },
        { label: "Warehouses", to: `${base}/invt/${paths.warehouse}` },
      ],
      chartData: warehouses.slice(0, 4).map((w, i) => ({
        label: w.name,
        value: Number(w.capacity || 0),
        color: ["#059669", "#0f7a82", "#0d71ec", "#8a38ba"][i % 4],
      })),
      formatVal: (v) => `${Number(v).toLocaleString("en-IN")} u`,
    },
    {
      key: "hr",
      name: "HR",
      subtitle: "Workforce & Payroll",
      accent: "#be123c",
      bg: "#ffe4e6",
      icon: Teams,
      metric: `${employees.length} Staff`,
      health: `${hrProdAvg}% prod`,
      to: `${base}/hr`,
      stats: [
        { label: "Net Payroll", value: formatCompactINR(hrNetPayroll) },
        { label: "Open Jobs", value: jobs.length },
        { label: "Onboarding", value: onboardingList.length },
      ],
      quickLinks: [
        { label: "Employees", to: `${base}/hr/${paths.hremployee}` },
        { label: "Recruitment", to: `${base}/hr/${paths.hrRecruitment}` },
        { label: "Payroll", to: `${base}/hr/${paths.hrsalary}` },
      ],
      chartData: Object.entries(
        employees.reduce((acc, e) => {
          const dept = e.jobInfo?.department || "General";
          acc[dept] = (acc[dept] || 0) + 1;
          return acc;
        }, {}),
      ).map(([label, value], i) => ({
        label,
        value,
        extra: "staff",
        color: ["#be123c", "#d97706", "#0d59c3", "#078029"][i % 4],
      })),
      formatVal: (v) => String(v),
    },
  ];

  const activeModule =
    MODULES.find((m) => m.key === selectedMod) || MODULES[0];

  // Cross-module Grouped Bar data
  const crossModuleFinancials = [
    { label: "PMS", primary: pmsBudgetTotal, secondary: pmsPaidTotal },
    { label: "CRM", primary: crmPipelineTotal, secondary: crmBillingTotal },
    { label: "ERP", primary: erpPoTotal, secondary: erpSoTotal },
    {
      label: "Inventory",
      primary: invtStockValue,
      secondary: Math.round(invtStockValue * 0.72),
    },
    { label: "HR Payroll", primary: hrGrossPayroll, secondary: hrNetPayroll },
  ];

  // 5-module individual preview data
  const pmsTrendMap = new Map();
  invoices.forEach((inv) => {
    const m = moment(inv.issueDate);
    if (!m.isValid()) return;
    const key = m.format("YYYY-MM");
    const row = pmsTrendMap.get(key) || {
      key,
      label: m.format("MMM"),
      primary: 0,
      secondary: 0,
    };
    row.primary += Number(inv.amount || 0);
    if (inv.status === "Paid") row.secondary += Number(inv.amount || 0);
    pmsTrendMap.set(key, row);
  });
  const pmsAreaData = Array.from(pmsTrendMap.values()).sort((a, b) =>
    a.key.localeCompare(b.key),
  );

  const crmFunnelData = [
    { stage: "New Lead", color: "#4f46e5" },
    { stage: "Qualified", color: "#0d71ec" },
    { stage: "Proposal", color: "#8a38ba" },
    { stage: "Won", color: "#078029" },
  ].map((s) => {
    const matched = leads.filter((l) => l.pipelineStage === s.stage);
    return {
      label: s.stage,
      count: matched.length,
      value: matched.reduce((sum, l) => sum + Number(l.budget || 0), 0),
      color: s.color,
    };
  });

  const erpShipmentSlices = [
    {
      label: "In Transit",
      value: trackings.filter((t) => t.status === "In Transit").length,
      color: "#0d59c3",
    },
    {
      label: "Delivered",
      value: trackings.filter((t) => t.status === "Delivered").length,
      color: "#078029",
    },
    {
      label: "Dispatched",
      value: trackings.filter((t) => t.status === "Dispatched").length,
      color: "#e95409",
    },
    {
      label: "Delayed",
      value: trackings.filter((t) => t.status === "Delayed").length,
      color: "#cc2b2f",
    },
  ];

  const invtBubbles = products.slice(0, 6).map((p, i) => ({
    id: p.id || p.code,
    label: p.name,
    shortLabel: p.code.split("-").slice(-1)[0],
    x: Math.min(95, Math.max(15, Math.round(Number(p.costPrice || 0) / 80))),
    y: Number(p.stockQuantity || 0),
    size: Number(p.stockQuantity || 0),
    color: ["#059669", "#0d71ec", "#8a38ba", "#e95409", "#0f7a82", "#be123c"][
      i % 6
    ],
  }));

  const hrDeptSlices = Object.entries(
    employees.reduce((acc, e) => {
      const dept = e.jobInfo?.department || "General";
      acc[dept] = (acc[dept] || 0) + 1;
      return acc;
    }, {}),
  ).map(([label, value], i) => ({
    label,
    value,
    color: ["#be123c", "#0d59c3", "#078029", "#d97706", "#8a38ba"][i % 5],
  }));

  return (
    <PmsPagesWithBreadcrumb
      title="Global Enterprise Overview"
      breadcrumbs={[{ label: "Overview", icon: <Dashboard />, to: base }]}
    >
      <DashboardWrap>
        <ModuleBanner $gradient="linear-gradient(135deg, #0f172a 0%, #1e3a8a 52%, #0f766e 100%)">
          <div className="banner-copy">
            <span>Unified 5-Module Command Center</span>
            <h2>Welcome back, {isUsername || "Admin"}</h2>
            <p>
              {companies.length} companies • {warehouses.length} hubs •{" "}
              {notifications.filter((n) => n.status === "Unread").length} unread
              alerts • Click any module card below to explore live charts
            </p>
          </div>
          <div className="banner-metrics">
            <div className="banner-stat">
              <strong>{formatCompactINR(grandEnterpriseValue)}</strong>
              <small>Enterprise Portfolio Value</small>
            </div>
            <div className="banner-stat">
              <strong>{totalRecords}</strong>
              <small>Active Operational Records</small>
            </div>
            <div className="banner-stat">
              <strong>{invtUnits.toLocaleString("en-IN")}</strong>
              <small>Inventory Units Tracked</small>
            </div>
          </div>
        </ModuleBanner>

        {/* Interactive 5-Module Selector Strip */}
        <ModuleStripGrid>
          {MODULES.map((mod) => {
            const IconComp = mod.icon;
            const isSelected = selectedMod === mod.key;
            return (
              <ModuleInteractiveCard
                key={mod.key}
                $active={isSelected}
                $accent={mod.accent}
                onClick={() => setSelectedMod(mod.key)}
              >
                <div className="card-top">
                  <div className="mod-title">
                    <strong>{mod.name}</strong>
                    <span>{mod.subtitle}</span>
                  </div>
                  <IconBox $bg={mod.bg} $color={mod.accent}>
                    <IconComp />
                  </IconBox>
                </div>
                <div className="card-metric">{mod.metric}</div>
                <div className="card-foot">
                  <span>{mod.health}</span>
                  <Link to={mod.to} onClick={(e) => e.stopPropagation()}>
                    Open {mod.name}
                  </Link>
                </div>
              </ModuleInteractiveCard>
            );
          })}
        </ModuleStripGrid>

        {/* Interactive Executive Analytics + Module Spotlight */}
        <TwoOneGrid>
          <Panel>
            <PanelHeader>
              <h3>Cross-Module Intelligence</h3>
              <TabBar>
                <TabPill
                  type="button"
                  $active={execView === "financials"}
                  onClick={() => setExecView("financials")}
                >
                  Financial Comparison
                </TabPill>
                <TabPill
                  type="button"
                  $active={execView === "trajectory"}
                  onClick={() => setExecView("trajectory")}
                >
                  Growth Trend
                </TabPill>
                <TabPill
                  type="button"
                  $active={execView === "health"}
                  onClick={() => setExecView("health")}
                >
                  5-Module Health
                </TabPill>
              </TabBar>
            </PanelHeader>

            {execView === "financials" && (
              <>
                <SeriesLegend>
                  <span>
                    <i style={{ background: "#1d4ed8" }} /> Gross / Committed
                  </span>
                  <span>
                    <i style={{ background: "#059669" }} /> Realized / Billed
                  </span>
                </SeriesLegend>
                <GroupedBarChart
                  data={crossModuleFinancials}
                  primaryLabel="Committed / Gross"
                  secondaryLabel="Realized / Net"
                  primaryColor="#1d4ed8"
                  secondaryColor="#059669"
                  formatValue={formatCompactINR}
                  height={240}
                />
              </>
            )}

            {execView === "trajectory" && (
              <>
                <SeriesLegend>
                  <span>
                    <i style={{ background: "#1d4ed8" }} /> PMS Budget &
                    Invoices
                  </span>
                  <span>
                    <i style={{ background: "#7c3aed" }} /> CRM Revenue
                  </span>
                  <span>
                    <i style={{ background: "#0f7a82" }} /> ERP Orders
                  </span>
                </SeriesLegend>
                <MultiLineChart
                  labels={["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"]}
                  series={[
                    {
                      name: "PMS",
                      color: "#1d4ed8",
                      values: [
                        Math.round(pmsInvoicedTotal * 0.5),
                        Math.round(pmsInvoicedTotal * 0.65),
                        Math.round(pmsInvoicedTotal * 0.78),
                        Math.round(pmsInvoicedTotal * 0.92),
                        pmsInvoicedTotal,
                        Math.round(pmsInvoicedTotal * 1.15),
                      ],
                    },
                    {
                      name: "CRM",
                      color: "#7c3aed",
                      values: [
                        Math.round(crmPipelineTotal * 0.45),
                        Math.round(crmPipelineTotal * 0.62),
                        Math.round(crmPipelineTotal * 0.74),
                        Math.round(crmPipelineTotal * 0.89),
                        crmPipelineTotal,
                        Math.round(crmPipelineTotal * 1.18),
                      ],
                    },
                    {
                      name: "ERP",
                      color: "#0f7a82",
                      values: [
                        Math.round((erpPoTotal + erpSoTotal) * 0.48),
                        Math.round((erpPoTotal + erpSoTotal) * 0.6),
                        Math.round((erpPoTotal + erpSoTotal) * 0.75),
                        Math.round((erpPoTotal + erpSoTotal) * 0.88),
                        erpPoTotal + erpSoTotal,
                        Math.round((erpPoTotal + erpSoTotal) * 1.1),
                      ],
                    },
                  ]}
                  formatValue={formatCompactINR}
                  height={240}
                />
              </>
            )}

            {execView === "health" && (
              <RadialGaugeCluster
                gauges={[
                  {
                    label: "PMS Execution",
                    percent: pmsTaskDonePct,
                    sub: `${tasks.length} tasks`,
                    color: "#1d4ed8",
                  },
                  {
                    label: "CRM Win Rate",
                    percent: crmWinPct,
                    sub: `${crmWonCount}/${leads.length} won`,
                    color: "#7c3aed",
                  },
                  {
                    label: "ERP QC Pass",
                    percent: qcPassPct,
                    sub: `${qcChecks.length} checks`,
                    color: "#0f7a82",
                  },
                  {
                    label: "GRN Verified",
                    percent: grnVerifiedPct,
                    sub: `${grns.length} receipts`,
                    color: "#059669",
                  },
                  {
                    label: "HR Productivity",
                    percent: hrProdAvg,
                    sub: `${employees.length} staff`,
                    color: "#be123c",
                  },
                ]}
              />
            )}
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>{activeModule.name} Live Spotlight</h3>
              <Link to={activeModule.to}>Full dashboard</Link>
            </PanelHeader>
            <SpotStatRow>
              {activeModule.stats.map((st) => (
                <div className="spot-box" key={st.label}>
                  <strong>{st.value}</strong>
                  <span>{st.label}</span>
                </div>
              ))}
            </SpotStatRow>
            <HorizontalBarChart
              data={activeModule.chartData}
              formatValue={activeModule.formatVal}
            />
            <QuickLinkRow>
              {activeModule.quickLinks.map((ql) => (
                <Link key={ql.to} to={ql.to}>
                  {ql.label}
                </Link>
              ))}
            </QuickLinkRow>
          </Panel>
        </TwoOneGrid>

        {/* All 5 Modules Visual Charts Grid */}
        <ThreeColGrid>
          <Panel>
            <PanelHeader>
              <h3>PMS Revenue Flow (Area)</h3>
              <Link to={`${base}/pms`}>PMS Overview</Link>
            </PanelHeader>
            <AreaLineChart
              data={
                pmsAreaData.length > 0
                  ? pmsAreaData
                  : [{ label: "Current", primary: pmsInvoicedTotal, secondary: pmsPaidTotal }]
              }
              primaryLabel="Invoiced"
              secondaryLabel="Paid"
              formatValue={formatCompactINR}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>CRM Sales Funnel</h3>
              <Link to={`${base}/cms`}>CRM Overview</Link>
            </PanelHeader>
            <FunnelChart
              stages={crmFunnelData}
              formatValue={formatCompactINR}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>ERP Freight & Shipments</h3>
              <Link to={`${base}/erp`}>ERP Overview</Link>
            </PanelHeader>
            <PieDonutChart
              slices={erpShipmentSlices}
              variant="donut"
              centerValue={trackings.length}
              centerLabel="Shipments"
            />
          </Panel>
        </ThreeColGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Inventory Stock vs Cost Index (Bubble)</h3>
              <Link to={`${base}/invt`}>Inventory Overview</Link>
            </PanelHeader>
            <BubbleChart
              points={invtBubbles}
              xLabel="Cost Index (%)"
              formatY={(v) => `${Number(v).toLocaleString("en-IN")} u`}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>HR Workforce Distribution & Recent Alerts</h3>
              <Link to={`${base}/hr`}>HR Overview</Link>
            </PanelHeader>
            <PieDonutChart
              slices={hrDeptSlices}
              variant="pie"
            />
            <FeedList>
              {milestones.slice(0, 1).map((m) => (
                <FeedItem key={m.id}>
                  <div className="feed-main">
                    <strong>PMS Milestone: {m.title}</strong>
                    <span>
                      {m.project} • {m.targetDate}
                    </span>
                  </div>
                  <MiniBadge $tone={m.status === "Achieved" ? "good" : "info"}>
                    {m.status}
                  </MiniBadge>
                </FeedItem>
              ))}
              {tickets.slice(0, 1).map((t) => (
                <FeedItem key={t.id}>
                  <div className="feed-main">
                    <strong>CRM Ticket: {t.subject}</strong>
                    <span>
                      {t.customerName} • {t.priority} priority •{" "}
                      {t.relatedOrder}
                    </span>
                  </div>
                  <MiniBadge $tone={t.status === "Resolved" ? "good" : "bad"}>
                    {t.status}
                  </MiniBadge>
                </FeedItem>
              ))}
            </FeedList>
          </Panel>
        </EqualColGrid>
      </DashboardWrap>
    </PmsPagesWithBreadcrumb>
  );
};
