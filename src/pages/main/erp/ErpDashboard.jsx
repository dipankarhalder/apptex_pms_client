import { Link } from "react-router-dom";
import { PmsPagesWithBreadcrumb } from "../pms/PmsPagesWithBreadcrumb";
import {
  GroupedBarChart,
  HorizontalBarChart,
  PieDonutChart,
  RadialGaugeCluster,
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
import { Dashboard, ErpSystem } from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";
import { useProductStore } from "../../../store/productStore";
import {
  usePmsVendorStore,
  usePmsSupplierStore,
  usePmsTrackingStore,
} from "../../../store/pms/pmsStores";
import {
  useErpPurchaseOrderStore,
  useErpSalesOrderStore,
  useErpQcStore,
  useErpSettlementStore,
  useErpMaintenanceStore,
} from "../../../store/erp/erpStores";
import { paths } from "../../../config/paths";

export const ErpDashboard = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/erp`;

  const products = useProductStore((s) => s.productInfo);
  const vendors = usePmsVendorStore((s) => s.items);
  const suppliers = usePmsSupplierStore((s) => s.items);
  const trackings = usePmsTrackingStore((s) => s.items);
  const purchaseOrders = useErpPurchaseOrderStore((s) => s.items);
  const salesOrders = useErpSalesOrderStore((s) => s.items);
  const qcChecks = useErpQcStore((s) => s.items);
  const settlements = useErpSettlementStore((s) => s.items);
  const maintenance = useErpMaintenanceStore((s) => s.items);

  const totalPOValue = purchaseOrders.reduce(
    (sum, p) => sum + Number(p.totalAmount || p.amount || 0),
    0,
  );
  const totalSOValue = salesOrders.reduce(
    (sum, s) => sum + Number(s.orderValue || s.amount || 0),
    0,
  );
  const totalInventoryValue = products.reduce(
    (sum, p) =>
      sum +
      Math.max(
        0,
        Number(p.stockQuantity || 0) -
          Number(p.wasteQuantity || 0) -
          Number(p.returnQuantity || 0),
      ) *
        Number(p.costPrice || 0),
    0,
  );

  const orderPairs = purchaseOrders.slice(0, 4).map((po, idx) => ({
    label: `Cycle ${idx + 1}`,
    shortLabel: po.poNumber?.split("-").slice(-1)[0] || `Q${idx + 1}`,
    primary: Number(po.totalAmount || po.amount || 0),
    secondary: Number(salesOrders[idx]?.orderValue || salesOrders[idx]?.amount || 0),
  }));

  const qcPassed = qcChecks.filter((q) => q.status === "Passed").length;
  const qcRate = qcChecks.length
    ? Math.round((qcPassed / qcChecks.length) * 100)
    : 0;
  const settledCount = settlements.filter(
    (s) => s.status === "Settled",
  ).length;
  const settleRate = settlements.length
    ? Math.round((settledCount / settlements.length) * 100)
    : 0;
  const mntDone = maintenance.filter((m) => m.status === "Completed").length;
  const mntRate = maintenance.length
    ? Math.round((mntDone / maintenance.length) * 100)
    : 0;

  const categoryTotals = products.reduce((acc, p) => {
    const cat = (p.category || "OTHER").replace("_", " ");
    acc[cat] =
      (acc[cat] || 0) + Number(p.stockQuantity || 0) * Number(p.costPrice || 0);
    return acc;
  }, {});

  const categoryBars = Object.entries(categoryTotals).map(([label, value], i) => ({
    label,
    value,
    color: ["#0d59c3", "#0f7a82", "#8a38ba", "#e95409"][i % 4],
  }));

  const shipmentCounts = trackings.reduce((acc, t) => {
    acc[t.status] = (acc[t.status] || 0) + 1;
    return acc;
  }, {});

  const shipmentSlices = [
    { label: "In Transit", value: shipmentCounts["In Transit"] || 0, color: "#0d59c3" },
    { label: "Delivered", value: shipmentCounts["Delivered"] || 0, color: "#078029" },
    { label: "Dispatched", value: shipmentCounts["Dispatched"] || 0, color: "#e95409" },
    { label: "Delayed", value: shipmentCounts["Delayed"] || 0, color: "#cc2b2f" },
  ];

  const breadcrumbs = [
    { label: "Overview", icon: <Dashboard />, to: `/${isUsername}` },
    { label: "ERP", icon: <ErpSystem />, to: base },
  ];

  return (
    <PmsPagesWithBreadcrumb
      title="ERP Overview & Supply Chain Telemetry"
      breadcrumbs={breadcrumbs}
    >
      <DashboardWrap>
        <ModuleBanner $gradient="linear-gradient(135deg, #0b4a9f 0%, #0f7a82 100%)">
          <div className="banner-copy">
            <span>Enterprise Resource Planning</span>
            <h2>Procurement, Manufacturing & Quality Command</h2>
            <p>
              {vendors.length} vendors • {suppliers.length} bulk raw-material
              suppliers • {qcChecks.length} XRF/grade inspections
            </p>
          </div>
          <div className="banner-metrics">
            <div className="banner-stat">
              <strong>{formatCompactINR(totalPOValue)}</strong>
              <small>Purchase Orders ({purchaseOrders.length})</small>
            </div>
            <div className="banner-stat">
              <strong>{formatCompactINR(totalSOValue)}</strong>
              <small>Sales Orders ({salesOrders.length})</small>
            </div>
            <div className="banner-stat">
              <strong>{formatCompactINR(totalInventoryValue)}</strong>
              <small>Material Valuation</small>
            </div>
          </div>
        </ModuleBanner>

        <TwoOneGrid>
          <Panel>
            <PanelHeader>
              <h3>Purchase vs Sales Order Volume (Grouped Bar Chart)</h3>
              <SeriesLegend>
                <span>
                  <i style={{ background: "#0d59c3" }} /> Purchase Orders
                </span>
                <span>
                  <i style={{ background: "#078029" }} /> Sales Orders
                </span>
              </SeriesLegend>
            </PanelHeader>
            <GroupedBarChart
              data={orderPairs}
              primaryLabel="Purchase"
              secondaryLabel="Sales"
              primaryColor="#0d59c3"
              secondaryColor="#078029"
              formatValue={formatCompactINR}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Plant & Compliance Gauges</h3>
              <Link to={`${base}/${paths.qualityControl}`}>Inspect QC</Link>
            </PanelHeader>
            <RadialGaugeCluster
              gauges={[
                {
                  label: "QC Pass Rate",
                  percent: qcRate,
                  sub: `${qcPassed}/${qcChecks.length} passed`,
                  color: "#078029",
                },
                {
                  label: "Settlements",
                  percent: settleRate,
                  sub: `${settledCount}/${settlements.length} cleared`,
                  color: "#0d59c3",
                },
                {
                  label: "Maintenance",
                  percent: mntRate,
                  sub: `${mntDone}/${maintenance.length} done`,
                  color: "#8a38ba",
                },
              ]}
            />
          </Panel>
        </TwoOneGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Material Valuation by Category (Horizontal Bar)</h3>
              <Link to={`${base}/${paths.production}`}>Production / BOM</Link>
            </PanelHeader>
            <HorizontalBarChart
              data={categoryBars}
              formatValue={formatCompactINR}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Freight & Logistics Breakdown (Donut)</h3>
              <Link to={`${base}/${paths.salesOrders}`}>View orders</Link>
            </PanelHeader>
            <PieDonutChart
              slices={shipmentSlices}
              variant="donut"
              centerValue={trackings.length}
              centerLabel="Shipments"
            />
          </Panel>
        </EqualColGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Recent Quality Control Inspections</h3>
              <Link to={`${base}/${paths.qualityControl}`}>All QC logs</Link>
            </PanelHeader>
            <FeedList>
              {qcChecks.slice(0, 4).map((q) => (
                <FeedItem key={q.id}>
                  <div className="feed-main">
                    <strong>
                      {q.inspectionCode} — {q.productName}
                    </strong>
                    <span>
                      {q.standard} • Batch {q.batchCode} • {q.inspector}
                    </span>
                  </div>
                  <MiniBadge
                    $tone={
                      q.status === "Passed"
                        ? "good"
                        : q.status === "Failed"
                          ? "bad"
                          : "warn"
                    }
                  >
                    {q.status}
                  </MiniBadge>
                </FeedItem>
              ))}
            </FeedList>
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Payments & Settlements Queue</h3>
              <Link to={`${base}/${paths.settlements}`}>Manage AP/AR</Link>
            </PanelHeader>
            <FeedList>
              {settlements.slice(0, 4).map((st) => (
                <FeedItem key={st.id}>
                  <div className="feed-main">
                    <strong>
                      {st.referenceCode} — {st.partyName}
                    </strong>
                    <span>
                      {st.type} • {formatINR(st.amount)} • Due {st.dueDate}
                    </span>
                  </div>
                  <MiniBadge $tone={st.status === "Settled" ? "good" : "warn"}>
                    {st.status}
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
