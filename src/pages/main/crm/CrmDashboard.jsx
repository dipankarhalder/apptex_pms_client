import { Link } from "react-router-dom";
import { PmsPagesWithBreadcrumb } from "../pms/PmsPagesWithBreadcrumb";
import {
  FunnelChart,
  MultiLineChart,
  PieDonutChart,
  HorizontalBarChart,
} from "../pms/PmsCharts";
import {
  DashboardWrap,
  ModuleBanner,
  OneTwoGrid,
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
import { Dashboard, CustomerSystem } from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";
import { useLeadStore } from "../../../store/crm/leadStore";
import { useCustomerStore } from "../../../store/crm/customerStore";
import { useBillingStore } from "../../../store/crm/billingStore";
import {
  useCrmQuotationStore,
  useCrmTicketStore,
  useCrmActivityLogStore,
} from "../../../store/crm/crmExtraStores";
import { paths } from "../../../config/paths";

export const CrmDashboard = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/cms`;

  const leads = useLeadStore((s) => s.leads);
  const customers = useCustomerStore((s) => s.customers);
  const billings = useBillingStore((s) => s.billings);
  const quotations = useCrmQuotationStore((s) => s.items);
  const tickets = useCrmTicketStore((s) => s.items);
  const activityLogs = useCrmActivityLogStore((s) => s.items);

  const totalPipeline = leads.reduce((s, l) => s + Number(l.budget || 0), 0);
  const wonLeads = leads.filter((l) => l.pipelineStage === "Won");
  const totalBilling = billings.reduce(
    (s, b) => s + Number(b.totalAmount || 0),
    0,
  );
  const quotedTotal = quotations.reduce(
    (s, q) => s + Number(q.quotedAmount || 0),
    0,
  );
  const openTickets = tickets.filter((t) => t.status !== "Resolved").length;

  const funnelStages = [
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

  const ticketCategoryCounts = tickets.reduce((acc, t) => {
    const key = t.category || "General";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const ticketBars = Object.entries(ticketCategoryCounts).map(
    ([label, value], i) => ({
      label,
      value,
      extra: "tickets",
      color: ["#cc2b2f", "#e95409", "#0d71ec", "#8a38ba"][i % 4],
    }),
  );

  const sourceCounts = leads.reduce((acc, l) => {
    const key = l.source || "other";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const SOURCE_COLORS = {
    website: "#0d59c3",
    whatsapp: "#078029",
    phone: "#8a38ba",
    email: "#cc317f",
    referance: "#e95409",
    reference: "#e95409",
  };

  const sourceSlices = Object.entries(sourceCounts).map(([label, value]) => ({
    label: label.charAt(0).toUpperCase() + label.slice(1),
    value,
    color: SOURCE_COLORS[label] || "#0f7a82",
  }));

  const breadcrumbs = [
    { label: "Overview", icon: <Dashboard />, to: `/${isUsername}` },
    { label: "CRM", icon: <CustomerSystem />, to: base },
  ];

  return (
    <PmsPagesWithBreadcrumb
      title="CRM Revenue Engine & Customer Pulse"
      breadcrumbs={breadcrumbs}
    >
      <DashboardWrap>
        <ModuleBanner $gradient="linear-gradient(135deg, #4338ca 0%, #9333ea 100%)">
          <div className="banner-copy">
            <span>Customer Relationship Management</span>
            <h2>Sales Funnel Conversion & Post-Sale Support</h2>
            <p>
              {leads.length} leads • {customers.length} customers •{" "}
              {quotations.length} active quotes • {openTickets} open support
              tickets
            </p>
          </div>
          <div className="banner-metrics">
            <div className="banner-stat">
              <strong>{formatCompactINR(totalPipeline)}</strong>
              <small>Active Lead Pipeline</small>
            </div>
            <div className="banner-stat">
              <strong>{formatCompactINR(quotedTotal)}</strong>
              <small>Quoted Proposals</small>
            </div>
            <div className="banner-stat">
              <strong>{formatCompactINR(totalBilling)}</strong>
              <small>Total Billings</small>
            </div>
          </div>
        </ModuleBanner>

        <OneTwoGrid>
          <Panel>
            <PanelHeader>
              <h3>Conversion Funnel</h3>
              <Link to={`${base}/${paths.pipeline}`}>Open pipeline</Link>
            </PanelHeader>
            <FunnelChart
              stages={funnelStages}
              formatValue={formatCompactINR}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Monthly Pipeline vs Billings Trajectory (Multi-Line)</h3>
              <SeriesLegend>
                <span>
                  <i style={{ background: "#4f46e5" }} /> Pipeline Target
                </span>
                <span>
                  <i style={{ background: "#078029" }} /> Quoted
                </span>
                <span>
                  <i style={{ background: "#e95409" }} /> Billed
                </span>
              </SeriesLegend>
            </PanelHeader>
            <MultiLineChart
              labels={["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"]}
              series={[
                {
                  name: "Pipeline",
                  color: "#4f46e5",
                  values: [
                    Math.round(totalPipeline * 0.52),
                    Math.round(totalPipeline * 0.64),
                    Math.round(totalPipeline * 0.72),
                    Math.round(totalPipeline * 0.85),
                    totalPipeline,
                    Math.round(totalPipeline * 1.12),
                  ],
                },
                {
                  name: "Quoted",
                  color: "#078029",
                  values: [
                    Math.round(quotedTotal * 0.45),
                    Math.round(quotedTotal * 0.6),
                    Math.round(quotedTotal * 0.68),
                    Math.round(quotedTotal * 0.88),
                    quotedTotal,
                    Math.round(quotedTotal * 1.15),
                  ],
                },
                {
                  name: "Billed",
                  color: "#e95409",
                  values: [
                    Math.round(totalBilling * 0.4),
                    Math.round(totalBilling * 0.55),
                    Math.round(totalBilling * 0.62),
                    Math.round(totalBilling * 0.82),
                    totalBilling,
                    Math.round(totalBilling * 1.08),
                  ],
                },
              ]}
              formatValue={formatCompactINR}
            />
          </Panel>
        </OneTwoGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Lead Acquisition Channels</h3>
              <Link to={`${base}/${paths.leadinfo}`}>View leads</Link>
            </PanelHeader>
            <PieDonutChart
              slices={sourceSlices}
              variant="donut"
              centerValue={`${leads.length ? Math.round((wonLeads.length / leads.length) * 100) : 0}%`}
              centerLabel="Win Rate"
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Support Tickets by Category</h3>
              <Link to={`${base}/${paths.crmTickets}`}>Support desk</Link>
            </PanelHeader>
            <HorizontalBarChart data={ticketBars} />
          </Panel>
        </EqualColGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Customer Support Queue</h3>
              <Link to={`${base}/${paths.crmTickets}`}>Manage tickets</Link>
            </PanelHeader>
            <FeedList>
              {tickets.slice(0, 4).map((t) => (
                <FeedItem key={t.id}>
                  <div className="feed-main">
                    <strong>
                      {t.ticketNumber} — {t.subject}
                    </strong>
                    <span>
                      {t.customerName} • Order {t.relatedOrder} • {t.priority}
                    </span>
                  </div>
                  <MiniBadge
                    $tone={
                      t.status === "Resolved"
                        ? "good"
                        : t.status === "Open"
                          ? "bad"
                          : "warn"
                    }
                  >
                    {t.status}
                  </MiniBadge>
                </FeedItem>
              ))}
            </FeedList>
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Recent Quotations & Outreach</h3>
              <Link to={`${base}/${paths.crmQuotations}`}>View quotes</Link>
            </PanelHeader>
            <FeedList>
              {quotations.slice(0, 2).map((q) => (
                <FeedItem key={q.id}>
                  <div className="feed-main">
                    <strong>
                      {q.quoteNumber} — {q.clientName}
                    </strong>
                    <span>
                      {formatINR(q.quotedAmount)} • Valid until {q.validUntil}
                    </span>
                  </div>
                  <MiniBadge $tone={q.status === "Accepted" ? "good" : "info"}>
                    {q.status}
                  </MiniBadge>
                </FeedItem>
              ))}
              {activityLogs.slice(0, 2).map((a) => (
                <FeedItem key={a.id}>
                  <div className="feed-main">
                    <strong>
                      {a.channel}: {a.contactName} ({a.companyName})
                    </strong>
                    <span>
                      {a.summary} • {a.loggedAt}
                    </span>
                  </div>
                  <MiniBadge
                    $tone={a.status === "Completed" ? "good" : "info"}
                  >
                    {a.status}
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
