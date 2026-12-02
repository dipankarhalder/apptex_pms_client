import { PmsPagesWithBreadcrumb } from "./pms/PmsPagesWithBreadcrumb";
import {
  DashboardWrap,
  KpiGrid,
  KpiCard,
  IconBox,
  QuickStatsRow,
  StatPill,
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
import { usePmsDealStore, usePmsTaskStore } from "../../store/pms/pmsStores";
import { useLeadStore } from "../../store/crm/leadStore";
import { useEmployeeStore } from "../../store/hr/employeeStore";
import { useProductStore } from "../../store/productStore";

export const DashboardPage = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}`;

  const companies = useCompanyStore((s) => s.companyInfo);
  const deals = usePmsDealStore((s) => s.items);
  const tasks = usePmsTaskStore((s) => s.items);
  const leads = useLeadStore((s) => s.leads);
  const employees = useEmployeeStore((s) => s.employees);
  const products = useProductStore((s) => s.productInfo);

  const dealTotal = deals.reduce((s, d) => s + Number(d.value || 0), 0);

  return (
    <PmsPagesWithBreadcrumb
      title="Workspace Overview"
      breadcrumbs={[
        { label: "Dashboard", icon: <Dashboard />, to: base },
      ]}
    >
      <DashboardWrap>
        <KpiGrid>
          <KpiCard>
            <div className="kpi-top">
              <span>PMS Deals Pipeline</span>
              <IconBox $bg="#c7ebff" $color="#0d59c3">
                <ProjectManage />
              </IconBox>
            </div>
            <div className="kpi-value">{formatCompactINR(dealTotal)}</div>
            <div className="kpi-sub">
              <strong>{tasks.length} tasks</strong> across {companies.length}{" "}
              companies
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>CRM Active Leads</span>
              <IconBox $bg="#d8ffda" $color="#078029">
                <CustomerSystem />
              </IconBox>
            </div>
            <div className="kpi-value">{leads.length}</div>
            <div className="kpi-sub">
              <strong>Customer pipeline</strong> & follow-ups
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>ERP Products</span>
              <IconBox $bg="#f8dbff" $color="#651c95">
                <ErpSystem />
              </IconBox>
            </div>
            <div className="kpi-value">{products.length}</div>
            <div className="kpi-sub">
              <strong>Catalog SKUs</strong> & supply chain
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>HR Workforce</span>
              <IconBox $bg="#ffe1c7" $color="#c54505">
                <Teams />
              </IconBox>
            </div>
            <div className="kpi-value">{employees.length}</div>
            <div className="kpi-sub">
              <strong>Employees</strong> & payroll records
            </div>
          </KpiCard>
        </KpiGrid>

        <QuickStatsRow>
          <StatPill to={`${base}/pms`}>
            <IconBox $bg="#c7ebff" $color="#0d59c3">
              <ProjectManage />
            </IconBox>
            <div className="stat-text">
              <strong>PMS</strong>
              <span>Open Dashboard</span>
            </div>
          </StatPill>

          <StatPill to={`${base}/cms`}>
            <IconBox $bg="#d8ffda" $color="#078029">
              <CustomerSystem />
            </IconBox>
            <div className="stat-text">
              <strong>CRM</strong>
              <span>Open Overview</span>
            </div>
          </StatPill>

          <StatPill to={`${base}/erp`}>
            <IconBox $bg="#f8dbff" $color="#651c95">
              <ErpSystem />
            </IconBox>
            <div className="stat-text">
              <strong>ERP</strong>
              <span>Open Dashboard</span>
            </div>
          </StatPill>

          <StatPill to={`${base}/hr`}>
            <IconBox $bg="#ffe1c7" $color="#c54505">
              <Teams />
            </IconBox>
            <div className="stat-text">
              <strong>HR</strong>
              <span>Open Overview</span>
            </div>
          </StatPill>
        </QuickStatsRow>

        <QuickStatsRow>
          <StatPill to={`${base}/invt`}>
            <IconBox $bg="#ccfff6" $color="#0f7a82">
              <StockSystem />
            </IconBox>
            <div className="stat-text">
              <strong>Inventory</strong>
              <span>Open Dashboard</span>
            </div>
          </StatPill>
        </QuickStatsRow>
      </DashboardWrap>
    </PmsPagesWithBreadcrumb>
  );
};
