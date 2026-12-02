import styled from "styled-components";
import { Link } from "react-router-dom";
import moment from "moment";
import { PmsPagesWithBreadcrumb } from "./PmsPagesWithBreadcrumb";
import {
  VerticalBarChart,
  AreaLineChart,
  PieDonutChart,
  BubbleChart,
} from "./PmsCharts";
import {
  Dashboard,
  ProjectManage,
  Deals,
  Tasks,
  Invoice,
  Clients,
  Assets,
  Companies,
  Notify,
} from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";
import { useCompanyStore } from "../../../store/companyStore";
import { useWarehouseStore } from "../../../store/warehouseStore";
import {
  usePmsDealStore,
  usePmsTaskStore,
  usePmsInvoiceStore,
  usePmsClientStore,
  usePmsAssetStore,
  usePmsTeamStore,
  usePmsActivityStore,
  usePmsNotificationStore,
} from "../../../store/pms/pmsStores";
import { paths } from "../../../config/paths";
import { fontSize, fontWeight } from "../../../styles/mixins";

const DashboardWrap = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const KpiGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const KpiCard = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.gray90};
  border-radius: 10px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: ${({ theme }) => theme.colors.shadow2};

  .kpi-top {
    display: flex;
    align-items: center;
    justify-content: space-between;

    span {
      ${fontSize("12px")}
      ${fontWeight("500")}
      color: ${({ theme }) => theme.colors.gray50};
    }
  }

  .kpi-value {
    ${fontSize("22px")}
    ${fontWeight("700")}
    color: ${({ theme }) => theme.colors.heading};
  }

  .kpi-sub {
    ${fontSize("11px")}
    ${fontWeight("500")}
    color: ${({ theme }) => theme.colors.gray50};
    display: flex;
    align-items: center;
    gap: 6px;

    strong {
      color: ${({ theme }) => theme.colors.blue30};
    }
  }
`;

const IconBox = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $bg }) => $bg};
  color: ${({ $color }) => $color};

  & > svg {
    width: 18px;
    height: 18px;

    & path {
      stroke: currentColor;
    }
  }
`;

const EqualColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 1080px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.gray90};
  border-radius: 10px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: ${({ theme }) => theme.colors.shadow2};
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  h3 {
    ${fontSize("14px")}
    ${fontWeight("600")}
    color: ${({ theme }) => theme.colors.heading};
  }

  a {
    ${fontSize("12px")}
    ${fontWeight("500")}
    color: ${({ theme }) => theme.colors.blue30};
    text-decoration: underline;
  }
`;

const SeriesLegend = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  ${fontSize("11px")}
  ${fontWeight("500")}
  color: ${({ theme }) => theme.colors.gray50};

  span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  i {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
`;

const FeedList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const FeedItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.sidebar};

  .feed-main {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;

    strong {
      ${fontSize("12px")}
      ${fontWeight("600")}
      color: ${({ theme }) => theme.colors.heading};
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    span {
      ${fontSize("11px")}
      color: ${({ theme }) => theme.colors.gray50};
    }
  }
`;

const MiniBadge = styled.span`
  flex-shrink: 0;
  padding: 3px 8px;
  border-radius: 5px;
  ${fontSize("11px")}
  ${fontWeight("500")}
  color: ${({ theme, $tone }) =>
    $tone === "good"
      ? theme.colors.green30
      : $tone === "bad"
        ? theme.colors.red30
        : $tone === "warn"
          ? theme.colors.orange40
          : theme.colors.blue30};
  background: ${({ theme, $tone }) =>
    $tone === "good"
      ? theme.colors.green100
      : $tone === "bad"
        ? theme.colors.red100
        : $tone === "warn"
          ? theme.colors.orange100
          : theme.colors.blue100};
`;

const QuickStatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const StatPill = styled(Link)`
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.gray90};
  background: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  gap: 10px;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.blue40};
  }

  .stat-text {
    display: flex;
    flex-direction: column;
    gap: 2px;

    strong {
      ${fontSize("15px")}
      ${fontWeight("700")}
      color: ${({ theme }) => theme.colors.heading};
    }

    span {
      ${fontSize("11px")}
      color: ${({ theme }) => theme.colors.gray50};
    }
  }
`;

const formatINR = (amount = 0) =>
  `₹ ${Number(amount).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const formatCompactINR = (amount = 0) => {
  const num = Number(amount || 0);
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)}Cr`;
  if (num >= 100000) return `₹${(num / 100000).toFixed(0)}L`;
  if (num >= 1000) return `₹${(num / 1000).toFixed(0)}K`;
  return `₹${num}`;
};

const formatCompactUnits = (val = 0) => {
  const num = Number(val || 0);
  if (num >= 1000) return `${(num / 1000).toFixed(0)}k`;
  return String(num);
};

const STAGE_COLOR = {
  "Closed Won": "#078029",
  Negotiation: "#0d59c3",
  Proposal: "#8a38ba",
  Qualified: "#e95409",
  "Closed Lost": "#cc2b2f",
};

const ASSET_PALETTE = ["#0d59c3", "#078029", "#8a38ba", "#e95409", "#0f7a82"];

export const PmsDashboard = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/pms`;

  const companyInfo = useCompanyStore((s) => s.companyInfo);
  const warehouseList = useWarehouseStore((s) => s.warehouseList);
  const deals = usePmsDealStore((s) => s.items);
  const tasks = usePmsTaskStore((s) => s.items);
  const invoices = usePmsInvoiceStore((s) => s.items);
  const clients = usePmsClientStore((s) => s.items);
  const assets = usePmsAssetStore((s) => s.items);
  const teams = usePmsTeamStore((s) => s.items);
  const activities = usePmsActivityStore((s) => s.items);
  const notifications = usePmsNotificationStore((s) => s.items);

  // Deal KPIs & Bar chart
  const totalDealValue = deals.reduce((sum, d) => sum + Number(d.value || 0), 0);
  const wonDeals = deals.filter((d) => d.stage === "Closed Won");
  const wonRate = deals.length
    ? Math.round((wonDeals.length / deals.length) * 100)
    : 0;

  const dealBarData = [
    { stage: "Closed Won", shortLabel: "Won" },
    { stage: "Negotiation", shortLabel: "Negotiation" },
    { stage: "Proposal", shortLabel: "Proposal" },
    { stage: "Qualified", shortLabel: "Qualified" },
    { stage: "Closed Lost", shortLabel: "Lost" },
  ].map((s) => {
    const matching = deals.filter((d) => d.stage === s.stage);
    const value = matching.reduce((sum, d) => sum + Number(d.value || 0), 0);
    return {
      label: s.stage,
      shortLabel: s.shortLabel,
      value,
      extra: `${matching.length} deal${matching.length === 1 ? "" : "s"}`,
      color: STAGE_COLOR[s.stage],
    };
  });

  // Bubble chart (Probability vs Deal Value)
  const dealBubbles = deals.map((d) => ({
    id: d.id,
    label: `${d.title} (${d.clientName})`,
    shortLabel: d.id,
    x: Number(d.probability ?? (d.stage === "Closed Won" ? 100 : 50)),
    y: Number(d.value || 0),
    size: Number(d.value || 0),
    color: STAGE_COLOR[d.stage] || "#0d71ec",
  }));

  // Invoice KPIs & Area/Line trend
  const totalInvoiced = invoices.reduce((s, inv) => s + Number(inv.amount || 0), 0);
  const paidAmount = invoices
    .filter((i) => i.status === "Paid")
    .reduce((s, i) => s + Number(i.amount || 0), 0);
  const overdueAmount = invoices
    .filter((i) => i.status === "Overdue")
    .reduce((s, i) => s + Number(i.amount || 0), 0);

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
      if (entry.status === "Paid") {
        current.secondary += Number(entry.amount || 0);
      }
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

  // Task Donut chart
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const inProgressTasks = tasks.filter((t) => t.status === "In Progress").length;
  const todoTasks = tasks.filter((t) => t.status === "To Do").length;
  const pendingTasks = tasks.filter((t) => t.status === "Pending").length;
  const taskCompletionPct = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const taskSlices = [
    { label: "Completed", value: completedTasks, color: "#078029" },
    { label: "In Progress", value: inProgressTasks, color: "#0d59c3" },
    { label: "To Do", value: todoTasks, color: "#8a38ba" },
    { label: "Pending", value: pendingTasks, color: "#e95409" },
  ];

  // Asset Pie chart
  const totalAssetValue = assets.reduce(
    (sum, a) => sum + Number(a.purchaseValue || 0),
    0,
  );
  const assetSlices = assets.map((asset, idx) => ({
    label: asset.category,
    value: Number(asset.purchaseValue || 0),
    color: ASSET_PALETTE[idx % ASSET_PALETTE.length],
  }));

  // Warehouse Bar chart
  const warehouseBarData = warehouseList.slice(0, 6).map((wh) => ({
    label: wh.name,
    shortLabel: wh.code.replace(/^WH-/, ""),
    value: Number(wh.capacity || 0),
    extra: wh.status,
    color: wh.status === "Active" ? "#0d71ec" : "#949494",
  }));

  const breadcrumbs = [
    { label: "Dashboard", icon: <Dashboard />, to: `/${isUsername}` },
    { label: "PMS", icon: <ProjectManage />, to: base },
  ];

  return (
    <PmsPagesWithBreadcrumb
      title="PMS Overview & Analytics"
      breadcrumbs={breadcrumbs}
    >
      <DashboardWrap>
        <KpiGrid>
          <KpiCard>
            <div className="kpi-top">
              <span>Deals Pipeline Value</span>
              <IconBox $bg="#c7ebff" $color="#0d59c3">
                <Deals />
              </IconBox>
            </div>
            <div className="kpi-value">{formatCompactINR(totalDealValue)}</div>
            <div className="kpi-sub">
              <strong>{deals.length} deals</strong> • {wonRate}% win rate
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Total Invoiced</span>
              <IconBox $bg="#d8ffda" $color="#078029">
                <Invoice />
              </IconBox>
            </div>
            <div className="kpi-value">{formatCompactINR(totalInvoiced)}</div>
            <div className="kpi-sub">
              <strong>{formatCompactINR(paidAmount)}</strong> collected •{" "}
              {formatCompactINR(overdueAmount)} overdue
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Project Tasks</span>
              <IconBox $bg="#f8dbff" $color="#651c95">
                <Tasks />
              </IconBox>
            </div>
            <div className="kpi-value">{tasks.length} Tasks</div>
            <div className="kpi-sub">
              <strong>{taskCompletionPct}% completed</strong> • {inProgressTasks}{" "}
              in progress
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Managed Asset Value</span>
              <IconBox $bg="#ffe1c7" $color="#c54505">
                <Assets />
              </IconBox>
            </div>
            <div className="kpi-value">{formatCompactINR(totalAssetValue)}</div>
            <div className="kpi-sub">
              <strong>{assets.length} assets</strong> across{" "}
              {warehouseList.length} warehouses
            </div>
          </KpiCard>
        </KpiGrid>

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

          <StatPill to={`${base}/${paths.notifications}`}>
            <IconBox $bg="#ffc5c4" $color="#a1151e">
              <Notify />
            </IconBox>
            <div className="stat-text">
              <strong>
                {notifications.filter((n) => n.status === "Unread").length}
              </strong>
              <span>Unread Alerts</span>
            </div>
          </StatPill>
        </QuickStatsRow>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Deal Pipeline by Stage (Bar Chart)</h3>
              <Link to={`${base}/${paths.deals}`}>View all deals</Link>
            </PanelHeader>
            <VerticalBarChart
              data={dealBarData}
              formatValue={formatCompactINR}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Revenue & Pipeline Trend (Area / Line Chart)</h3>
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
        </EqualColGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Task Distribution (Donut Chart)</h3>
              <Link to={`${base}/${paths.tasks}`}>Manage tasks</Link>
            </PanelHeader>
            <PieDonutChart
              slices={taskSlices}
              variant="donut"
              centerValue={tasks.length}
              centerLabel="Total Tasks"
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Asset Value by Category (Pie Chart)</h3>
              <Link to={`${base}/${paths.assets}`}>Manage assets</Link>
            </PanelHeader>
            <PieDonutChart
              slices={assetSlices}
              variant="pie"
              formatCount={formatCompactINR}
            />
          </Panel>
        </EqualColGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Deal Value vs Win Probability (Bubble Chart)</h3>
              <Link to={`${base}/${paths.deals}`}>Inspect deals</Link>
            </PanelHeader>
            <BubbleChart
              points={dealBubbles}
              xLabel="Win Probability (%)"
              formatY={formatCompactINR}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Warehouse Capacity Overview (Bar Chart)</h3>
              <Link to={`${base}/${paths.warehouse}`}>View warehouses</Link>
            </PanelHeader>
            <VerticalBarChart
              data={warehouseBarData}
              formatValue={formatCompactUnits}
            />
          </Panel>
        </EqualColGrid>

        <Panel>
          <PanelHeader>
            <h3>Recent Invoices & Operational Activities</h3>
            <Link to={`${base}/${paths.invoices}`}>View invoices</Link>
          </PanelHeader>
          <EqualColGrid>
            <FeedList>
              {invoices.slice(0, 3).map((inv) => (
                <FeedItem key={inv.id}>
                  <div className="feed-main">
                    <strong>
                      {inv.invoiceNumber} — {inv.clientName}
                    </strong>
                    <span>
                      {formatINR(inv.amount)} • Due {inv.dueDate}
                    </span>
                  </div>
                  <MiniBadge
                    $tone={
                      inv.status === "Paid"
                        ? "good"
                        : inv.status === "Overdue"
                          ? "bad"
                          : "warn"
                    }
                  >
                    {inv.status}
                  </MiniBadge>
                </FeedItem>
              ))}
            </FeedList>

            <FeedList>
              {activities.slice(0, 3).map((act) => (
                <FeedItem key={act.id}>
                  <div className="feed-main">
                    <strong>{act.title}</strong>
                    <span>
                      {act.type} • {act.assignedTo} • {act.scheduledDate}
                    </span>
                  </div>
                  <MiniBadge
                    $tone={act.status === "Completed" ? "good" : "info"}
                  >
                    {act.status}
                  </MiniBadge>
                </FeedItem>
              ))}
            </FeedList>
          </EqualColGrid>
        </Panel>
      </DashboardWrap>
    </PmsPagesWithBreadcrumb>
  );
};
