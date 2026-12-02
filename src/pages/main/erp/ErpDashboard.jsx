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
} from "../pms/DashboardStyles";
import {
  Dashboard,
  ErpSystem,
  Products,
  Vendors,
  Teams,
  Tracking,
} from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";
import { useProductStore } from "../../../store/productStore";
import {
  usePmsVendorStore,
  usePmsSupplierStore,
  usePmsTrackingStore,
} from "../../../store/pms/pmsStores";
import { paths } from "../../../config/paths";

export const ErpDashboard = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/erp`;

  const products = useProductStore((s) => s.productInfo);
  const vendors = usePmsVendorStore((s) => s.items);
  const suppliers = usePmsSupplierStore((s) => s.items);
  const trackings = usePmsTrackingStore((s) => s.items);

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

  const categoryTotals = products.reduce((acc, p) => {
    const cat = p.category || "OTHER";
    const val = Number(p.stockQuantity || 0) * Number(p.costPrice || 0);
    acc[cat] = (acc[cat] || 0) + val;
    return acc;
  }, {});

  const categoryBars = Object.entries(categoryTotals).map(([cat, value], i) => ({
    label: cat.replace("_", " "),
    shortLabel: cat.split("_")[0],
    value,
    color: ["#0d59c3", "#8a38ba", "#078029", "#e95409"][i % 4],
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
    { label: "Dashboard", icon: <Dashboard />, to: `/${isUsername}` },
    { label: "ERP", icon: <ErpSystem />, to: base },
  ];

  return (
    <PmsPagesWithBreadcrumb
      title="ERP Overview & Supply Chain Analytics"
      breadcrumbs={breadcrumbs}
    >
      <DashboardWrap>
        <KpiGrid>
          <KpiCard>
            <div className="kpi-top">
              <span>Stock Valuation</span>
              <IconBox $bg="#c7ebff" $color="#0d59c3">
                <Products />
              </IconBox>
            </div>
            <div className="kpi-value">{formatCompactINR(totalInventoryValue)}</div>
            <div className="kpi-sub">
              <strong>{products.length} SKUs</strong> active in catalog
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Registered Vendors</span>
              <IconBox $bg="#d8ffda" $color="#078029">
                <Vendors />
              </IconBox>
            </div>
            <div className="kpi-value">{vendors.length}</div>
            <div className="kpi-sub">
              <strong>
                {vendors.filter((v) => v.status === "Active").length} active
              </strong>{" "}
              procurement partners
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Raw Material Suppliers</span>
              <IconBox $bg="#f8dbff" $color="#651c95">
                <Teams />
              </IconBox>
            </div>
            <div className="kpi-value">{suppliers.length}</div>
            <div className="kpi-sub">
              <strong>
                {suppliers.filter((s) => s.status === "Active").length} active
              </strong>{" "}
              bulk suppliers
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Active Shipments</span>
              <IconBox $bg="#ffe1c7" $color="#c54505">
                <Tracking />
              </IconBox>
            </div>
            <div className="kpi-value">{trackings.length}</div>
            <div className="kpi-sub">
              <strong>{shipmentCounts["In Transit"] || 0} in transit</strong> •{" "}
              {shipmentCounts["Delayed"] || 0} delayed
            </div>
          </KpiCard>
        </KpiGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Inventory Valuation by Category</h3>
              <Link to={`${base}/${paths.products}`}>View products</Link>
            </PanelHeader>
            <VerticalBarChart data={categoryBars} formatValue={formatCompactINR} />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Shipment Tracking Status</h3>
              <Link to={`${base}/${paths.trackings}`}>View trackings</Link>
            </PanelHeader>
            <PieDonutChart
              slices={shipmentSlices}
              variant="donut"
              centerValue={trackings.length}
              centerLabel="Shipments"
            />
          </Panel>
        </EqualColGrid>

        <Panel>
          <PanelHeader>
            <h3>Recent Dispatches & Top Vendors</h3>
            <Link to={`${base}/${paths.vendors}`}>Manage vendors</Link>
          </PanelHeader>
          <EqualColGrid>
            <FeedList>
              {trackings.slice(0, 3).map((t) => (
                <FeedItem key={t.id}>
                  <div className="feed-main">
                    <strong>
                      {t.trackingCode} — {t.productName}
                    </strong>
                    <span>
                      {t.origin} → {t.destination} ({t.quantity})
                    </span>
                  </div>
                  <MiniBadge
                    $tone={
                      t.status === "Delivered"
                        ? "good"
                        : t.status === "Delayed"
                          ? "bad"
                          : "info"
                    }
                  >
                    {t.status}
                  </MiniBadge>
                </FeedItem>
              ))}
            </FeedList>

            <FeedList>
              {vendors.slice(0, 3).map((v) => (
                <FeedItem key={v.id}>
                  <div className="feed-main">
                    <strong>{v.name}</strong>
                    <span>
                      {v.category} • {v.city} • {v.rating}
                    </span>
                  </div>
                  <MiniBadge $tone={v.status === "Active" ? "good" : "bad"}>
                    {v.status}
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
