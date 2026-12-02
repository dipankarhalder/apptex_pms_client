import styled from "styled-components";
import { Link } from "react-router-dom";
import { fontSize, fontWeight } from "../../../styles/mixins";

export const DashboardWrap = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const KpiGrid = styled.div`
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

export const KpiCard = styled.div`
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

export const IconBox = styled.div`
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

export const EqualColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 1080px) {
    grid-template-columns: 1fr;
  }
`;

export const TwoOneGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;

  @media (max-width: 1120px) {
    grid-template-columns: 1fr;
  }
`;

export const OneTwoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 16px;

  @media (max-width: 1120px) {
    grid-template-columns: 1fr;
  }
`;

export const ThreeColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 1180px) {
    grid-template-columns: 1fr;
  }
`;

export const ModuleBanner = styled.div`
  border-radius: 12px;
  padding: 20px 24px;
  background: ${({ $gradient }) =>
    $gradient || "linear-gradient(135deg, #0d59c3 0%, #0f7a82 100%)"};
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  box-shadow: ${({ theme }) => theme.colors.shadow2};

  .banner-copy {
    display: flex;
    flex-direction: column;
    gap: 4px;

    span {
      ${fontSize("11px")}
      ${fontWeight("600")}
      text-transform: uppercase;
      letter-spacing: 0.06em;
      opacity: 0.85;
    }

    h2 {
      ${fontSize("20px")}
      ${fontWeight("700")}
      color: #ffffff;
    }

    p {
      ${fontSize("12px")}
      opacity: 0.9;
      margin: 0;
    }
  }

  .banner-metrics {
    display: flex;
    align-items: center;
    gap: 18px;
    flex-wrap: wrap;
  }

  .banner-stat {
    background: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.22);
    border-radius: 8px;
    padding: 8px 14px;
    display: flex;
    flex-direction: column;
    gap: 2px;

    strong {
      ${fontSize("16px")}
      ${fontWeight("700")}
      color: #ffffff;
    }

    small {
      ${fontSize("10.5px")}
      opacity: 0.88;
    }
  }
`;

export const SeriesLegend = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    ${fontSize("11px")}
    ${fontWeight("500")}
    color: ${({ theme }) => theme.colors.gray40};

    i {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      display: inline-block;
    }
  }
`;

export const Panel = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.gray90};
  border-radius: 10px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: ${({ theme }) => theme.colors.shadow2};
`;

export const PanelHeader = styled.div`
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

export const FeedList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const FeedItem = styled.div`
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

export const MiniBadge = styled.span`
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

export const QuickStatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const StatPill = styled(Link)`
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

export const formatCompactINR = (amount = 0) => {
  const num = Number(amount || 0);
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)}Cr`;
  if (num >= 100000) return `₹${(num / 100000).toFixed(0)}L`;
  if (num >= 1000) return `₹${(num / 1000).toFixed(0)}K`;
  return `₹${num}`;
};

export const formatINR = (amount = 0) =>
  `₹ ${Number(amount).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
