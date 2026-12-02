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
  formatCompactINR,
} from "../pms/DashboardStyles";
import {
  Dashboard,
  StockSystem,
  Products,
  Companies,
} from "../../../components/common/Icons";
import { useAuthStore } from "../../../store/authStore";
import { useProductStore } from "../../../store/productStore";
import { useWarehouseStore } from "../../../store/warehouseStore";

export const InvtDashboard = () => {
  const { isUsername } = useAuthStore();
  const base = `/${isUsername}/invt`;

  const products = useProductStore((s) => s.productInfo);
  const warehouses = useWarehouseStore((s) => s.warehouseList);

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

  const stockBars = products.slice(0, 6).map((p, i) => ({
    label: p.name,
    shortLabel: p.code.split("-").slice(-1)[0],
    value: Number(p.stockQuantity || 0),
    color: ["#0d59c3", "#078029", "#8a38ba", "#e95409", "#0f7a82", "#cc317f"][
      i % 6
    ],
  }));

  const warehouseSlices = warehouses.slice(0, 5).map((wh, i) => ({
    label: wh.code,
    value: Number(wh.capacity || 0),
    color: ["#0d59c3", "#078029", "#8a38ba", "#e95409", "#0f7a82"][i % 5],
  }));

  const breadcrumbs = [
    { label: "Dashboard", icon: <Dashboard />, to: `/${isUsername}` },
    { label: "Inventory", icon: <StockSystem />, to: base },
  ];

  return (
    <PmsPagesWithBreadcrumb
      title="Stock & Inventory Overview"
      breadcrumbs={breadcrumbs}
    >
      <DashboardWrap>
        <KpiGrid>
          <KpiCard>
            <div className="kpi-top">
              <span>Total Stock Units</span>
              <IconBox $bg="#c7ebff" $color="#0d59c3">
                <StockSystem />
              </IconBox>
            </div>
            <div className="kpi-value">{totalUnits.toLocaleString("en-IN")}</div>
            <div className="kpi-sub">
              <strong>{products.length} tracked</strong> materials & goods
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Gross Stock Value</span>
              <IconBox $bg="#d8ffda" $color="#078029">
                <Products />
              </IconBox>
            </div>
            <div className="kpi-value">{formatCompactINR(totalStockValue)}</div>
            <div className="kpi-sub">
              <strong>INR valuation</strong> across plants
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Warehouses</span>
              <IconBox $bg="#f8dbff" $color="#651c95">
                <Companies />
              </IconBox>
            </div>
            <div className="kpi-value">{warehouses.length}</div>
            <div className="kpi-sub">
              <strong>
                {warehouses.filter((w) => w.status === "Active").length} active
              </strong>{" "}
              storage hubs
            </div>
          </KpiCard>

          <KpiCard>
            <div className="kpi-top">
              <span>Waste & Returns</span>
              <IconBox $bg="#ffe1c7" $color="#c54505">
                <Products />
              </IconBox>
            </div>
            <div className="kpi-value">
              {(totalWaste + totalReturns).toLocaleString("en-IN")}
            </div>
            <div className="kpi-sub">
              <strong>{totalWaste.toLocaleString("en-IN")}</strong> waste •{" "}
              {totalReturns.toLocaleString("en-IN")} returns
            </div>
          </KpiCard>
        </KpiGrid>

        <EqualColGrid>
          <Panel>
            <PanelHeader>
              <h3>Stock Quantity by Item</h3>
            </PanelHeader>
            <VerticalBarChart data={stockBars} />
          </Panel>

          <Panel>
            <PanelHeader>
              <h3>Storage Capacity Share by Warehouse</h3>
            </PanelHeader>
            <PieDonutChart slices={warehouseSlices} variant="pie" />
          </Panel>
        </EqualColGrid>
      </DashboardWrap>
    </PmsPagesWithBreadcrumb>
  );
};
