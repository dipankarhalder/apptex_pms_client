import { Link } from "react-router-dom";
import moment from "moment";
import { PmsPagesWithBreadcrumb } from "./PmsPagesWithBreadcrumb";
import {
  AreaLineChart,
  PieDonutChart,
  BubbleChart,
  HorizontalBarChart,
  RadialGaugeCluster,
} from "./PmsCharts";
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
  QuickStatsRow,
  StatPill,
  IconBox,
  formatCompactINR,
  formatINR,
} from "./DashboardStyles";
import {
  Dashboard,
  ProjectManage,
  Companies,
  Clients,
  Tasks,
} from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";
import { useCompanyStore } from "../../../store/companyStore";
import {
  usePmsProjectStore,
  usePmsDealStore,
  usePmsTaskStore,
  usePmsInvoiceStore,
  usePmsClientStore,
  usePmsAssetStore,
  usePmsTeamStore,
  usePmsMilestoneStore,
  usePmsRiskStore,
  usePmsNotificationStore,
} from "../../../store/pms/pmsStores";
import { paths } from "../../../config/paths";

const STAGE_COLOR = {
  "Closed Won": "#078029",
  Negotiation: "#0d59c3",
  Proposal: "#8a38ba",
  Qualified: "#e95409",
  "Closed Lost": "#cc2b2f",
};

export const PmsDashboard = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/pms`;

  const companyInfo = useCompanyStore((s) => s.companyInfo);
  const projects = usePmsProjectStore((s) => s.items);
  const deals = usePmsDealStore((s) => s.items);
  const tasks = usePmsTaskStore((s) => s.items);
  const invoices = usePmsInvoiceStore((s) => s.items);
  const clients = usePmsClientStore((s) => s.items);
  const assets = usePmsAssetStore((s) => s.items);
  const teams = usePmsTeamStore((s) => s.items);
  const milestones = usePmsMilestoneStore((s) => s.items);
  const risks = usePmsRiskStore((s) => s.items);
  const notifications = usePmsNotificationStore((s) => s.items);

  const totalBudget = projects.reduce((s, p) => s + Number(p.budget || 0), 0);
  const totalInvoiced = invoices.reduce((s, inv) => s + Number(inv.amount || 0), 0);
  const paidAmount = invoices
    .filter((i) => i.status === "Paid")
    .reduce((s, i) => s + Number(i.amount || 0), 0);

  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const inProgressTasks = tasks.filter((t) => t.status === "In Progress").length;
  const todoTasks = tasks.filter((t) => t.status === "To Do").length;
  const pendingTasks = tasks.filter((t) => t.status === "Pending").length;
  const taskPct = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const achievedMilestones = milestones.filter(
    (m) => m.status === "Achieved" || m.status === "Completed",
  ).length;
  const milestonePct = milestones.length
    ? Math.round((achievedMilestones / milestones.length) * 100)
    : 0;
  const mitigatedRisks = risks.filter(
    (r) => r.status === "Mitigated" || r.status === "Resolved",
  ).length;
  const riskMitigationPct = risks.length
    ? Math.round((mitigatedRisks / risks.length) * 100)
    : 0;
  const invoiceCollectedPct = totalInvoiced
    ? Math.round((paidAmount / totalInvoiced) * 100)
    : 0;

  const taskSlices = [
    { label: "Completed", value: completedTasks, color: "#078029" },
    { label: "In Progress", value: inProgressTasks, color: "#0d59c3" },
    { label: "To Do", value: todoTasks, color: "#8a38ba" },
    { label: "Pending", value: pendingTasks, color: "#e95409" },
  ];

  const monthBuckets = new Map();
  [...invoices, ...deals].forEach((entry) => {
    const rawDate = entry.issueDate || entry.closingDate;
    if (!rawDate) return;
    const m = moment(rawDate);
    if (!m.isValid()) return;
    const key = m.format("YYYY-MM");
    const label = m.format("MMM YY");
    const current = monthBuckets.get(key) || {
      key,
      label,
      primary: 0,
      secondary: 0,
    };
    if (entry.invoiceNumber) {
      current.primary += Number(entry.amount || 0);
      if (entry.status === "Paid") current.secondary += Number(entry.amount || 0);
    } else if (entry.stage === "Closed Won") {
      current.secondary += Number(entry.value || 0) * 0.25;
      current.primary += Number(entry.value || 0) * 0.35;
    } else {
      current.primary += Number(entry.value || 0) * 0.2;
    }
    monthBuckets.set(key, current);
  });

  const cashflowSeries = Array.from(monthBuckets.values()).sort((a, b) =>
    a.key.localeCompare(b.key),
  );

  const projectBars = projects.slice(0, 5).map((prj, idx) => ({
    label: prj.name,
    value: Number(prj.budget || 0),
    extra: `${prj.progress ?? 50}% done`,
    color: ["#1e293b", "#0d59c3", "#078029", "#8a38ba", "#e95409"][idx % 5],
  }));

  const dealBubbles = deals.map((d) => ({
    id: d.id,
    label: `${d.title} (${d.clientName})`,
    shortLabel: d.id,
    x: Number(d.probability ?? (d.stage === "Closed Won" ? 100 : 50)),
    y: Number(d.value || 0),
    size: Number(d.value || 0),
    color: STAGE_COLOR[d.stage] || "#0d71ec",
  }));

  const breadcrumbs = [
    { label: "Overview", icon: <Dashboard />, to: `/${isUsername}` },
    { label: "PMS", icon: <ProjectManage />, to: base },
  ];

  return (
    <PmsPagesWithBreadcrumb
      title="PMS Executive Project Cockpit"
      breadcrumbs={breadcrumbs}
    >
      <DashboardWrap>
        <ModuleBanner $gradient="linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)">
          <div className="banner-copy">
            <span>Project Management System</span>
            <h2>Portfolio Execution, Milestones & Financials</h2>
            <p>
              {projects.length} active initiatives • {tasks.length} tracked
              tasks • {milestones.length} delivery milestones • {risks.length}{" "}
              risks logged
            </p>
          </div>
          <div className="banner-metrics">
            <div className="banner-stat">
              <strong>{formatCompactINR(totalBudget)}</strong>
              <small>Portfolio Budget</small>
            </div>
            <div className="banner-stat">
              <strong>{formatCompactINR(totalInvoiced)}</strong>
              <small>Total Invoiced</small>
            </div>
            <div className="banner-stat">
              <strong>{assets.length}</strong>
              <small>Managed Assets</small>
            </div>
          </div>
        </ModuleBanner>

        <QuickStatsRow>
          <StatPill to={`${base}/${paths.company}`}>
            <IconBox $bg="#c7ebff" $color="#0d59c3">
              <Companies />
            </IconBox>
            <div className="stat-text">
              <strong>{companyInfo.length}</strong>
              <span>Companies</span>
            </div>
          </StatPill>

          <StatPill to={`${base}/${paths.clients}`}>
            <IconBox $bg="#d8ffda" $color="#078029">
              <Clients />
            </IconBox>
            <div className="stat-text">
              <strong>{clients.length}</strong>
              <span>Active Clients</span>
            </div>
          </StatPill>

          <StatPill to={`${base}/${paths.teams}`}>
            <IconBox $bg="#f8dbff" $color="#651c95">
              <ProjectManage />
            </IconBox>
            <div className="stat-text">
              <strong>{teams.length}</strong>
              <span>Project Teams</span>
            </div>
          </StatPill>

          <StatPill to={`${base}/${paths.tasks}`}>
            <IconBox $bg="#ffe1c7" $color="#c54505">
              <Tasks />
            </IconBox>
            <div className="stat-text">
              <strong>
                {notifications.filter((n) => n.status === "Unread").length}
              </strong>
              <span>Unread Alerts</span>
            </div>
          </StatPill>
        </QuickStatsRow>

        <TwoOneGrid>
          <Panel>
            <PanelHeader>
              <h3>Projected vs Collected Revenue Trend (Area Chart)</h3>
              <SeriesLegend>
                <span>
                  <i style={{ background: "#0d71ec" }} /> Projected
                </span>
                <span>
                  <i style={{ background: "#109932" }} /> Collected
                </span>
              </SeriesLegend>
            </PanelHeader>
            <AreaLineChart
              data={cashflowSeries}
              primaryLabel="Projected"
              secondaryLabel="Collected"
              formatValue={formatCompactINR}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Task Distribution</h3>
              <Link to={`${base}/${paths.tasks}`}>Manage tasks</Link>
            </PanelHeader>
            <PieDonutChart
              slices={taskSlices}
              variant="donut"
              centerValue={tasks.length}
              centerLabel="Tasks"
            />
          </Panel>
        </TwoOneGrid>

        <Panel>
          <PanelHeader>
            <h3>Delivery Health & Financial Gauges</h3>
            <Link to={`${base}/${paths.milestones}`}>View milestones</Link>
          </PanelHeader>
          <RadialGaugeCluster
            gauges={[
              {
                label: "Tasks Done",
                percent: taskPct,
                sub: `${completedTasks}/${tasks.length} tasks`,
                color: "#078029",
              },
              {
                label: "Milestones Hit",
                percent: milestonePct,
                sub: `${achievedMilestones}/${milestones.length} achieved`,
                color: "#0d59c3",
              },
              {
                label: "Cash Collected",
                percent: invoiceCollectedPct,
                sub: formatCompactINR(paidAmount),
                color: "#8a38ba",
              },
              {
                label: "Risks Mitigated",
                percent: riskMitigationPct,
                sub: `${mitigatedRisks}/${risks.length} resolved`,
                color: "#e95409",
              },
            ]}
          />
        </Panel>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Project Budgets & Progress (Horizontal Bar)</h3>
              <Link to={`${base}/${paths.projects}`}>All projects</Link>
            </PanelHeader>
            <HorizontalBarChart
              data={projectBars}
              formatValue={formatCompactINR}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Deal Size vs Win Probability (Bubble Chart)</h3>
              <Link to={`/${isUsername}/cms/${paths.deals}`}>Inspect deals</Link>
            </PanelHeader>
            <BubbleChart
              points={dealBubbles}
              xLabel="Win Probability (%)"
              formatY={formatCompactINR}
            />
          </Panel>
        </EqualColGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Upcoming Milestones & Deliverables</h3>
              <Link to={`${base}/${paths.milestones}`}>View all</Link>
            </PanelHeader>
            <FeedList>
              {milestones.slice(0, 4).map((m) => (
                <FeedItem key={m.id}>
                  <div className="feed-main">
                    <strong>{m.title}</strong>
                    <span>
                      {m.project} • Target {m.targetDate} • {m.completion}
                    </span>
                  </div>
                  <MiniBadge $tone={m.status === "Achieved" ? "good" : "info"}>
                    {m.status}
                  </MiniBadge>
                </FeedItem>
              ))}
            </FeedList>
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Risk & Issue Log + Invoices</h3>
              <Link to={`${base}/${paths.risks}`}>Manage risks</Link>
            </PanelHeader>
            <FeedList>
              {risks.slice(0, 2).map((r) => (
                <FeedItem key={r.id}>
                  <div className="feed-main">
                    <strong>
                      {r.issueCode} — {r.title}
                    </strong>
                    <span>
                      {r.project} • {r.severity} severity • {r.owner}
                    </span>
                  </div>
                  <MiniBadge $tone={r.status === "Mitigated" ? "good" : "bad"}>
                    {r.status}
                  </MiniBadge>
                </FeedItem>
              ))}
              {invoices.slice(0, 2).map((inv) => (
                <FeedItem key={inv.id}>
                  <div className="feed-main">
                    <strong>
                      {inv.invoiceNumber} — {inv.clientName}
                    </strong>
                    <span>
                      {formatINR(inv.amount)} • Due {inv.dueDate}
                    </span>
                  </div>
                  <MiniBadge $tone={inv.status === "Paid" ? "good" : "warn"}>
                    {inv.status}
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
