import { Link } from "react-router-dom";
import { PmsPagesWithBreadcrumb } from "../pms/PmsPagesWithBreadcrumb";
import {
  GroupedBarChart,
  HorizontalBarChart,
  BubbleChart,
  PieDonutChart,
  RadialGaugeCluster,
} from "../pms/PmsCharts";
import {
  DashboardWrap,
  ModuleBanner,
  ThreeColGrid,
  EqualColGrid,
  Panel,
  PanelHeader,
  SeriesLegend,
  FeedList,
  FeedItem,
  MiniBadge,
  formatCompactINR,
} from "../pms/DashboardStyles";
import { Dashboard, StockSystem } from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";
import { useProductStore } from "../../../store/productStore";
import { useWarehouseStore } from "../../../store/warehouseStore";
import {
  useInvtGrnStore,
  useInvtDispatchStore,
  useInvtAuditStore,
  useInvtAlertStore,
} from "../../../store/invt/invtStores";
import { paths } from "../../../config/paths";

export const InvtDashboard = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/invt`;

  const products = useProductStore((s) => s.productInfo);
  const warehouses = useWarehouseStore((s) => s.warehouseList);
  const grns = useInvtGrnStore((s) => s.items);
  const dispatches = useInvtDispatchStore((s) => s.items);
  const audits = useInvtAuditStore((s) => s.items);
  const alerts = useInvtAlertStore((s) => s.items);

  const totalUnits = products.reduce(
    (s, p) => s + Number(p.stockQuantity || 0),
    0,
  );
  const totalWaste = products.reduce(
    (s, p) => s + Number(p.wasteQuantity || 0),
    0,
  );
  const totalReturns = products.reduce(
    (s, p) => s + Number(p.returnQuantity || 0),
    0,
  );
  const totalStockValue = products.reduce(
    (s, p) => s + Number(p.stockQuantity || 0) * Number(p.costPrice || 0),
    0,
  );

  const verifiedGrns = grns.filter((g) => g.status === "Verified").length;
  const reconciledAudits = audits.filter(
    (a) => a.status === "Reconciled",
  ).length;
  const activeWhPct = warehouses.length
    ? Math.round(
        (warehouses.filter((w) => w.status === "Active").length /
          warehouses.length) *
          100,
      )
    : 0;

  const inboundOutboundData = warehouses.slice(0, 4).map((wh, idx) => ({
    label: wh.code || wh.name,
    shortLabel: wh.code,
    primary: grns.filter((g) => g.warehouse?.includes(wh.name.split(" ")[0]))
      .length * 1200 + (idx + 1) * 800,
    secondary: dispatches.filter((d) =>
      d.warehouse?.includes(wh.name.split(" ")[0]),
    ).length * 950 + (idx + 1) * 550,
  }));

  const warehouseCapacityBars = warehouses.slice(0, 5).map((wh, i) => ({
    label: `${wh.name} (${wh.code})`,
    value: Number(wh.capacity || 0),
    extra: wh.type,
    color: ["#0f7a82", "#0d59c3", "#078029", "#8a38ba", "#e95409"][i % 5],
  }));

  const stockBubbles = products.slice(0, 6).map((p, i) => ({
    id: p.id || p.code,
    label: p.name,
    shortLabel: p.code.split("-").slice(-1)[0],
    x: Math.min(95, Math.max(12, Math.round((Number(p.costPrice || 0) / 100) + 15))),
    y: Number(p.stockQuantity || 0),
    size: Math.max(1, Number(p.wasteQuantity || 0) + Number(p.returnQuantity || 0) + 50),
    color: ["#0d59c3", "#078029", "#8a38ba", "#e95409", "#0f7a82", "#cc317f"][
      i % 6
    ],
  }));

  const stockCategorySlices = ["RAW_MATERIAL", "INTERMEDIATE", "FINISHED_GOOD"].map(
    (cat, i) => ({
      label: cat.replace("_", " "),
      value: products.filter((p) => p.category === cat).length,
      color: ["#0f7a82", "#8a38ba", "#078029"][i],
    }),
  );

  const breadcrumbs = [
    { label: "Overview", icon: <Dashboard />, to: `/${isUsername}` },
    { label: "Inventory", icon: <StockSystem />, to: base },
  ];

  return (
    <PmsPagesWithBreadcrumb
      title="Stock, Warehouse & Movement Overview"
      breadcrumbs={breadcrumbs}
    >
      <DashboardWrap>
        <ModuleBanner $gradient="linear-gradient(135deg, #06635c 0%, #0d71ec 100%)">
          <div className="banner-copy">
            <span>Inventory & Warehouse Control</span>
            <h2>Real-Time Stock Health & Dispatch Velocity</h2>
            <p>
              {warehouses.length} storage hubs • {grns.length} GRNs logged •{" "}
              {dispatches.length} outbound challans • {alerts.length} reorder
              alerts
            </p>
          </div>
          <div className="banner-metrics">
            <div className="banner-stat">
              <strong>{totalUnits.toLocaleString("en-IN")}</strong>
              <small>Total Stock Units</small>
            </div>
            <div className="banner-stat">
              <strong>{formatCompactINR(totalStockValue)}</strong>
              <small>Gross Valuation</small>
            </div>
            <div className="banner-stat">
              <strong>{(totalWaste + totalReturns).toLocaleString("en-IN")}</strong>
              <small>Waste & Returns</small>
            </div>
          </div>
        </ModuleBanner>

        <ThreeColGrid>
          <Panel>
            <PanelHeader>
              <h3>Operations Readiness</h3>
              <Link to={`${base}/${paths.stockAudits}`}>Audits</Link>
            </PanelHeader>
            <RadialGaugeCluster
              gauges={[
                {
                  label: "Hubs Active",
                  percent: activeWhPct,
                  sub: `${warehouses.length} hubs`,
                  color: "#0f7a82",
                },
                {
                  label: "GRN Verified",
                  percent: grns.length
                    ? Math.round((verifiedGrns / grns.length) * 100)
                    : 0,
                  sub: `${verifiedGrns}/${grns.length}`,
                  color: "#078029",
                },
                {
                  label: "Cycle Matched",
                  percent: audits.length
                    ? Math.round((reconciledAudits / audits.length) * 100)
                    : 0,
                  sub: `${reconciledAudits}/${audits.length}`,
                  color: "#0d59c3",
                },
              ]}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Inbound vs Outbound Flow</h3>
              <SeriesLegend>
                <span>
                  <i style={{ background: "#0f7a82" }} /> GRN Inbound
                </span>
                <span>
                  <i style={{ background: "#e95409" }} /> Dispatch
                </span>
              </SeriesLegend>
            </PanelHeader>
            <GroupedBarChart
              data={inboundOutboundData}
              primaryLabel="Inbound"
              secondaryLabel="Outbound"
              primaryColor="#0f7a82"
              secondaryColor="#e95409"
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>SKU Category Share</h3>
              <Link to={`${base}/${paths.products}`}>Catalog</Link>
            </PanelHeader>
            <PieDonutChart
              slices={stockCategorySlices}
              variant="pie"
            />
          </Panel>
        </ThreeColGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Warehouse Capacity Utilization (Horizontal Bar)</h3>
              <Link to={`${base}/${paths.warehouse}`}>Manage hubs</Link>
            </PanelHeader>
            <HorizontalBarChart
              data={warehouseCapacityBars}
              formatValue={(v) => `${Number(v).toLocaleString("en-IN")} units`}
            />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Stock Depth vs Unit Cost Index (Bubble Chart)</h3>
              <Link to={`${base}/${paths.return}`}>Returns</Link>
            </PanelHeader>
            <BubbleChart
              points={stockBubbles}
              xLabel="Unit Cost Index (%)"
              formatY={(v) => `${Number(v).toLocaleString("en-IN")} u`}
            />
          </Panel>
        </EqualColGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Recent GRN Inbound Receipts</h3>
              <Link to={`${base}/${paths.grn}`}>View GRNs</Link>
            </PanelHeader>
            <FeedList>
              {grns.slice(0, 4).map((g) => (
                <FeedItem key={g.id}>
                  <div className="feed-main">
                    <strong>
                      {g.grnNumber} — {g.productName}
                    </strong>
                    <span>
                      {g.supplierName} • {g.receivedQuantity} • {g.warehouse}
                    </span>
                  </div>
                  <MiniBadge $tone={g.status === "Verified" ? "good" : "warn"}>
                    {g.status}
                  </MiniBadge>
                </FeedItem>
              ))}
            </FeedList>
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Outbound Dispatch & Cycle Audits</h3>
              <Link to={`${base}/${paths.dispatch}`}>Dispatches</Link>
            </PanelHeader>
            <FeedList>
              {dispatches.slice(0, 2).map((d) => (
                <FeedItem key={d.id}>
                  <div className="feed-main">
                    <strong>
                      {d.challanNumber} — {d.customerName}
                    </strong>
                    <span>
                      {d.productName} • {d.dispatchedQty} ({d.vehicleNumber})
                    </span>
                  </div>
                  <MiniBadge $tone={d.status === "Delivered" ? "good" : "info"}>
                    {d.status}
                  </MiniBadge>
                </FeedItem>
              ))}
              {audits.slice(0, 2).map((a) => (
                <FeedItem key={a.id}>
                  <div className="feed-main">
                    <strong>
                      Audit {a.auditCode} — {a.productName}
                    </strong>
                    <span>
                      {a.warehouse} • Variance: {a.variance}
                    </span>
                  </div>
                  <MiniBadge $tone={a.status === "Reconciled" ? "good" : "warn"}>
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
