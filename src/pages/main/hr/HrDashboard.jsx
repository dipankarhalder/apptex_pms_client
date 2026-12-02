import { Link } from "react-router-dom";
import { PmsPagesWithBreadcrumb } from "../pms/PmsPagesWithBreadcrumb";
import { VerticalBarChart, PieDonutChart } from "../pms/PmsCharts";
import {
  DashboardWrap,
  KpiGrid,
  KpiCard,
  IconBox,
  EqualColGrid,
  Panel,
  PanelHeader,
  FeedList,
  FeedItem,
  MiniBadge,
  formatCompactINR,
  formatINR,
} from "../pms/DashboardStyles";
import {
  Dashboard,
  Teams,
  User,
  Billings,
  Project,
} from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";
import { useEmployeeStore } from "../../../store/hr/employeeStore";
import { useSalaryStore } from "../../../store/hr/salaryStore";
import { useOnboardingStore } from "../../../store/hr/onboardingStore";
import { useHolidayStore } from "../../../store/hr/holidayStore";
import { paths } from "../../../config/paths";

export const HrDashboard = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/hr`;

  const employees = useEmployeeStore((s) => s.employees);
  const salaries = useSalaryStore((s) => s.salaries);
  const onboardingList = useOnboardingStore((s) => s.onboardingList);
  const holidays = useHolidayStore((s) => s.holidays);

  const totalPayroll = salaries.reduce((s, sal) => s + Number(sal.netSalary || 0), 0);

  const deptCounts = employees.reduce((acc, emp) => {
    const dept = emp.jobInfo?.department || "General";
    acc[dept] = (acc[dept] || 0) + 1;
    return acc;
  }, {});

  const deptBars = Object.entries(deptCounts).map(([dept, count], idx) => ({
    label: dept,
    shortLabel: dept.length > 10 ? `${dept.slice(0, 9)}…` : dept,
    value: count,
    color: ["#0d59c3", "#078029", "#8a38ba", "#e95409", "#0f7a82"][idx % 5],
  }));

  const onboardStatusCounts = onboardingList.reduce((acc, item) => {
    const st = item.onboardingStatus || "In Progress";
    acc[st] = (acc[st] || 0) + 1;
    return acc;
  }, {});

  const onboardSlices = [
    { label: "Completed", value: onboardStatusCounts["Completed"] || 0, color: "#078029" },
    { label: "In Progress", value: onboardStatusCounts["In Progress"] || 0, color: "#0d59c3" },
    { label: "On Hold", value: onboardStatusCounts["On Hold"] || 0, color: "#e95409" },
    { label: "Rejected", value: onboardStatusCounts["Rejected"] || 0, color: "#cc2b2f" },
  ];

  const breadcrumbs = [
    { label: "Dashboard", icon: <Dashboard />, to: `/${isUsername}` },
    { label: "HR", icon: <Teams />, to: base },
  ];

  return (
    <PmsPagesWithBreadcrumb
      title="HR Overview & Workforce Analytics"
      breadcrumbs={breadcrumbs}
    >
      <DashboardWrap>
        <KpiGrid>
          <KpiCard>
            <div className="kpi-top">
              <span>Total Employees</span>
              <IconBox $bg="#c7ebff" $color="#0d59c3">
                <User />
              </IconBox>
            </div>
            <div className="kpi-value">{employees.length}</div>
            <div className="kpi-sub">
              <strong>{Object.keys(deptCounts).length} departments</strong> active
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Monthly Net Payroll</span>
              <IconBox $bg="#d8ffda" $color="#078029">
                <Billings />
              </IconBox>
            </div>
            <div className="kpi-value">{formatCompactINR(totalPayroll)}</div>
            <div className="kpi-sub">
              <strong>{salaries.length} payroll</strong> records processed
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Onboarding Pipeline</span>
              <IconBox $bg="#f8dbff" $color="#651c95">
                <Project />
              </IconBox>
            </div>
            <div className="kpi-value">{onboardingList.length}</div>
            <div className="kpi-sub">
              <strong>{onboardStatusCounts["Completed"] || 0} completed</strong> •{" "}
              {onboardStatusCounts["On Hold"] || 0} on hold
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Annual Holidays</span>
              <IconBox $bg="#ffe1c7" $color="#c54505">
                <Teams />
              </IconBox>
            </div>
            <div className="kpi-value">{holidays.length}</div>
            <div className="kpi-sub">
              <strong>Calendar 2026</strong> holiday schedule
            </div>
          </KpiCard>
        </KpiGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Employees by Department</h3>
              <Link to={`${base}/${paths.hremployee}`}>View employees</Link>
            </PanelHeader>
            <VerticalBarChart data={deptBars} />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Onboarding Status</h3>
              <Link to={`${base}/${paths.hronboard}`}>View onboarding</Link>
            </PanelHeader>
            <PieDonutChart
              slices={onboardSlices}
              variant="donut"
              centerValue={onboardingList.length}
              centerLabel="Candidates"
            />
          </Panel>
        </EqualColGrid>

        <Panel>
          <PanelHeader>
            <h3>Upcoming Holidays & Payroll Snapshot</h3>
            <Link to={`${base}/${paths.hrsalary}`}>View salaries</Link>
          </PanelHeader>
          <EqualColGrid>
            <FeedList>
              {holidays.slice(0, 3).map((h) => (
                <FeedItem key={`${h.date}-${h.name}`}>
                  <div className="feed-main">
                    <strong>{h.name}</strong>
                    <span>
                      {h.day} • {h.date}
                    </span>
                  </div>
                  <MiniBadge $tone="info">{h.type}</MiniBadge>
                </FeedItem>
              ))}
            </FeedList>

            <FeedList>
              {salaries.slice(0, 3).map((sal) => (
                <FeedItem key={sal.employeeId}>
                  <div className="feed-main">
                    <strong>
                      {sal.name} ({sal.employeeId})
                    </strong>
                    <span>
                      {sal.department} • Net {formatINR(sal.netSalary)}
                    </span>
                  </div>
                  <MiniBadge $tone="good">{sal.status}</MiniBadge>
                </FeedItem>
              ))}
            </FeedList>
          </EqualColGrid>
        </Panel>
      </DashboardWrap>
    </PmsPagesWithBreadcrumb>
  );
};
