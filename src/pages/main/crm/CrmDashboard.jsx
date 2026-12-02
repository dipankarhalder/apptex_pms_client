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
  CustomerSystem,
  Deals,
  User,
  Billings,
  Reports,
} from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";
import { useLeadStore } from "../../../store/crm/leadStore";
import { useCustomerStore } from "../../../store/crm/customerStore";
import { useBillingStore } from "../../../store/crm/billingStore";
import { paths } from "../../../config/paths";

export const CrmDashboard = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/cms`;

  const leads = useLeadStore((s) => s.leads);
  const customers = useCustomerStore((s) => s.customers);
  const billings = useBillingStore((s) => s.billings);

  const totalPipeline = leads.reduce((s, l) => s + Number(l.budget || 0), 0);
  const wonLeads = leads.filter((l) => l.pipelineStage === "Won");
  const totalBilling = billings.reduce(
    (s, b) => s + Number(b.totalAmount || 0),
    0,
  );
  const activeCustomers = customers.filter((c) => c.status === "Active").length;

  const stageBars = [
    { stage: "New Lead", color: "#0d59c3" },
    { stage: "Qualified", color: "#e95409" },
    { stage: "Proposal", color: "#8a38ba" },
    { stage: "Won", color: "#078029" },
    { stage: "Lost", color: "#cc2b2f" },
  ].map((s) => {
    const items = leads.filter((l) => l.pipelineStage === s.stage);
    return {
      label: s.stage,
      shortLabel: s.stage === "New Lead" ? "New" : s.stage,
      value: items.reduce((sum, l) => sum + Number(l.budget || 0), 0),
      extra: `${items.length} leads`,
      color: s.color,
    };
  });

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
    { label: "Dashboard", icon: <Dashboard />, to: `/${isUsername}` },
    { label: "CRM", icon: <CustomerSystem />, to: base },
  ];

  return (
    <PmsPagesWithBreadcrumb
      title="CRM Overview & Analytics"
      breadcrumbs={breadcrumbs}
    >
      <DashboardWrap>
        <KpiGrid>
          <KpiCard>
            <div className="kpi-top">
              <span>Total Leads</span>
              <IconBox $bg="#c7ebff" $color="#0d59c3">
                <Deals />
              </IconBox>
            </div>
            <div className="kpi-value">{leads.length}</div>
            <div className="kpi-sub">
              <strong>{wonLeads.length} won</strong> •{" "}
              {formatCompactINR(totalPipeline)} pipeline
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Active Customers</span>
              <IconBox $bg="#d8ffda" $color="#078029">
                <User />
              </IconBox>
            </div>
            <div className="kpi-value">{activeCustomers}</div>
            <div className="kpi-sub">
              <strong>{customers.length} total</strong> customer accounts
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Total CRM Billings</span>
              <IconBox $bg="#f8dbff" $color="#651c95">
                <Billings />
              </IconBox>
            </div>
            <div className="kpi-value">{formatCompactINR(totalBilling)}</div>
            <div className="kpi-sub">
              <strong>{billings.length} documents</strong> (invoices & quotes)
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Conversion Rate</span>
              <IconBox $bg="#ffe1c7" $color="#c54505">
                <Reports />
              </IconBox>
            </div>
            <div className="kpi-value">
              {leads.length ? Math.round((wonLeads.length / leads.length) * 100) : 0}%
            </div>
            <div className="kpi-sub">
              <strong>{wonLeads.length} converted</strong> from {leads.length} leads
            </div>
          </KpiCard>
        </KpiGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Sales Pipeline Value by Stage</h3>
              <Link to={`${base}/${paths.pipeline}`}>Open pipeline</Link>
            </PanelHeader>
            <VerticalBarChart data={stageBars} formatValue={formatCompactINR} />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Leads by Source</h3>
              <Link to={`${base}/${paths.leadinfo}`}>View all leads</Link>
            </PanelHeader>
            <PieDonutChart
              slices={sourceSlices}
              variant="donut"
              centerValue={leads.length}
              centerLabel="Leads"
            />
          </Panel>
        </EqualColGrid>

        <Panel>
          <PanelHeader>
            <h3>Recent CRM Leads & Billings</h3>
            <Link to={`${base}/${paths.crmbilling}`}>View billings</Link>
          </PanelHeader>
          <EqualColGrid>
            <FeedList>
              {leads.slice(0, 3).map((lead) => (
                <FeedItem key={lead.id}>
                  <div className="feed-main">
                    <strong>
                      {lead.companyName} — {lead.name}
                    </strong>
                    <span>
                      {formatINR(lead.budget)} • {lead.location}
                    </span>
                  </div>
                  <MiniBadge $tone={lead.pipelineStage === "Won" ? "good" : "info"}>
                    {lead.pipelineStage}
                  </MiniBadge>
                </FeedItem>
              ))}
            </FeedList>

            <FeedList>
              {billings.slice(0, 3).map((bill) => (
                <FeedItem key={bill.id}>
                  <div className="feed-main">
                    <strong>
                      {bill.id} — {bill.companyName}
                    </strong>
                    <span>
                      {formatINR(bill.totalAmount)} • {bill.billingType}
                    </span>
                  </div>
                  <MiniBadge
                    $tone={bill.paymentStatus === "Paid" ? "good" : "warn"}
                  >
                    {bill.paymentStatus}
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
