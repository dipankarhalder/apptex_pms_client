import { Link } from "react-router-dom";
import { PmsPagesWithBreadcrumb } from "../pms/PmsPagesWithBreadcrumb";
import {
  RadialGaugeCluster,
  GroupedBarChart,
  HorizontalBarChart,
  PieDonutChart,
} from "../pms/PmsCharts";
import {
  DashboardWrap,
  ModuleBanner,
  TwoOneGrid,
  EqualColGrid,
  Panel,
  PanelHeader,
  SeriesLegend,
  FeedList,
  FeedItem,
  MiniBadge,
  formatCompactINR,
  formatINR,
} from "../pms/DashboardStyles";
import { Dashboard, Teams } from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";
import { useEmployeeStore } from "../../../store/hr/employeeStore";
import { useSalaryStore } from "../../../store/hr/salaryStore";
import { useOnboardingStore } from "../../../store/hr/onboardingStore";
import { useHolidayStore } from "../../../store/hr/holidayStore";
import {
  useHrRecruitmentStore,
  useHrReviewStore,
  useHrExpenseStore,
} from "../../../store/hr/hrExtraStores";
import { paths } from "../../../config/paths";

export const HrDashboard = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/hr`;

  const employees = useEmployeeStore((s) => s.employees);
  const salaries = useSalaryStore((s) => s.salaries);
  const onboardingList = useOnboardingStore((s) => s.onboardingList);
  const holidays = useHolidayStore((s) => s.holidays);
  const jobs = useHrRecruitmentStore((s) => s.items);
  const reviews = useHrReviewStore((s) => s.items);
  const expenses = useHrExpenseStore((s) => s.items);

  const totalNetPayroll = salaries.reduce(
    (s, sal) => s + Number(sal.netSalary || 0),
    0,
  );
  const totalGrossPayroll = salaries.reduce(
    (s, sal) => s + Number(sal.grossSalary || 0),
    0,
  );
  const pendingClaimsTotal = expenses
    .filter((e) => e.status === "Pending")
    .reduce((s, e) => s + Number(e.amount || 0), 0);

  const deptPayroll = salaries.reduce((acc, sal) => {
    const dept = sal.department || "General";
    if (!acc[dept]) acc[dept] = { gross: 0, net: 0 };
    acc[dept].gross += Number(sal.grossSalary || 0);
    acc[dept].net += Number(sal.netSalary || 0);
    return acc;
  }, {});

  const payrollPairs = Object.entries(deptPayroll).map(([dept, vals]) => ({
    label: dept,
    shortLabel: dept.length > 9 ? `${dept.slice(0, 8)}…` : dept,
    primary: vals.gross,
    secondary: vals.net,
  }));

  const deptCounts = employees.reduce((acc, emp) => {
    const dept = emp.jobInfo?.department || "General";
    acc[dept] = (acc[dept] || 0) + 1;
    return acc;
  }, {});

  const deptBars = Object.entries(deptCounts).map(([label, value], idx) => ({
    label,
    value,
    extra: "employees",
    color: ["#be123c", "#0d59c3", "#078029", "#8a38ba", "#e95409"][idx % 5],
  }));

  const onboardCompleted = onboardingList.filter(
    (o) => o.onboardingStatus === "Completed",
  ).length;
  const onboardPct = onboardingList.length
    ? Math.round((onboardCompleted / onboardingList.length) * 100)
    : 0;
  const avgProdScore = reviews.length
    ? Math.round(
        reviews.reduce((s, r) => s + Number(r.productivityScore || 0), 0) /
          reviews.length,
      )
    : 85;
  const completedReviews = reviews.filter(
    (r) => r.status === "Completed",
  ).length;
  const reviewPct = reviews.length
    ? Math.round((completedReviews / reviews.length) * 100)
    : 0;

  const onboardSlices = [
    {
      label: "Completed",
      value: onboardCompleted,
      color: "#078029",
    },
    {
      label: "In Progress",
      value: onboardingList.filter((o) => o.onboardingStatus === "In Progress")
        .length,
      color: "#0d59c3",
    },
    {
      label: "On Hold",
      value: onboardingList.filter((o) => o.onboardingStatus === "On Hold")
        .length,
      color: "#e95409",
    },
    {
      label: "Rejected",
      value: onboardingList.filter((o) => o.onboardingStatus === "Rejected")
        .length,
      color: "#cc2b2f",
    },
  ];

  const breadcrumbs = [
    { label: "Overview", icon: <Dashboard />, to: `/${isUsername}` },
    { label: "HR", icon: <Teams />, to: base },
  ];

  return (
    <PmsPagesWithBreadcrumb
      title="HR Workforce Pulse & Payroll Analytics"
      breadcrumbs={breadcrumbs}
    >
      <DashboardWrap>
        <ModuleBanner $gradient="linear-gradient(135deg, #be123c 0%, #d97706 100%)">
          <div className="banner-copy">
            <span>Human Resources & Talent Operations</span>
            <h2>Workforce Productivity, Payroll & Hiring</h2>
            <p>
              {employees.length} employees across {Object.keys(deptCounts).length}{" "}
              departments • {jobs.length} open requisitions • {holidays.length}{" "}
              holidays
            </p>
          </div>
          <div className="banner-metrics">
            <div className="banner-stat">
              <strong>{formatCompactINR(totalNetPayroll)}</strong>
              <small>Monthly Net Payroll</small>
            </div>
            <div className="banner-stat">
              <strong>{avgProdScore}%</strong>
              <small>Avg Productivity</small>
            </div>
            <div className="banner-stat">
              <strong>{formatCompactINR(pendingClaimsTotal)}</strong>
              <small>Pending Claims</small>
            </div>
          </div>
        </ModuleBanner>

        <Panel>
          <PanelHeader>
            <h3>Workforce Readiness & Appraisal Health (Radial Gauges)</h3>
            <Link to={`${base}/${paths.hrReviews}`}>Performance reviews</Link>
          </PanelHeader>
          <RadialGaugeCluster
            gauges={[
              {
                label: "Productivity Avg",
                percent: avgProdScore,
                sub: `${reviews.length} reviews`,
                color: "#be123c",
              },
              {
                label: "Onboarding Done",
                percent: onboardPct,
                sub: `${onboardCompleted}/${onboardingList.length} onboarded`,
                color: "#078029",
              },
              {
                label: "Appraisal Cycle",
                percent: reviewPct,
                sub: `${completedReviews}/${reviews.length} closed`,
                color: "#0d59c3",
              },
              {
                label: "Net/Gross Ratio",
                percent: totalGrossPayroll
                  ? Math.round((totalNetPayroll / totalGrossPayroll) * 100)
                  : 0,
                sub: formatCompactINR(totalNetPayroll),
                color: "#d97706",
              },
            ]}
          />
        </Panel>

        <TwoOneGrid>
          <Panel>
            <PanelHeader>
              <h3>Gross vs Net Payroll by Department (Grouped Bar)</h3>
              <SeriesLegend>
                <span>
                  <i style={{ background: "#d97706" }} /> Gross Salary
                </span>
                <span>
                  <i style={{ background: "#078029" }} /> Net Salary
                </span>
              </SeriesLegend>
            </PanelHeader>
            <GroupedBarChart
              data={payrollPairs}
              primaryLabel="Gross"
              secondaryLabel="Net"
              primaryColor="#d97706"
              secondaryColor="#078029"
              formatValue={formatCompactINR}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Onboarding Breakdown</h3>
              <Link to={`${base}/${paths.hronboard}`}>Manage</Link>
            </PanelHeader>
            <PieDonutChart
              slices={onboardSlices}
              variant="donut"
              centerValue={onboardingList.length}
              centerLabel="Candidates"
            />
          </Panel>
        </TwoOneGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Headcount by Department (Horizontal Bar)</h3>
              <Link to={`${base}/${paths.hremployee}`}>All employees</Link>
            </PanelHeader>
            <HorizontalBarChart data={deptBars} />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Open Requisitions & Expense Claims</h3>
              <Link to={`${base}/${paths.hrRecruitment}`}>Hiring board</Link>
            </PanelHeader>
            <FeedList>
              {jobs.slice(0, 2).map((j) => (
                <FeedItem key={j.id}>
                  <div className="feed-main">
                    <strong>
                      {j.jobCode} — {j.jobTitle}
                    </strong>
                    <span>
                      {j.department} • {j.location} • {j.applicants} applicants
                    </span>
                  </div>
                  <MiniBadge $tone={j.status === "Open" ? "info" : "good"}>
                    {j.status}
                  </MiniBadge>
                </FeedItem>
              ))}
              {expenses.slice(0, 2).map((e) => (
                <FeedItem key={e.id}>
                  <div className="feed-main">
                    <strong>
                      {e.claimCode} — {e.employeeName}
                    </strong>
                    <span>
                      {e.category} • {formatINR(e.amount)}
                    </span>
                  </div>
                  <MiniBadge
                    $tone={e.status === "Reimbursed" ? "good" : "warn"}
                  >
                    {e.status}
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
