import { useEffect } from "react";
import styled, { keyframes } from "styled-components";
import moment from "moment";
import { Cross, Edit, Delete } from "../../../components/common/Icons";
import { fontSize, fontWeight } from "../../../styles/mixins";

const slideFromRight = keyframes`
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100vh;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: flex-end;
  z-index: 998;
  animation: ${fadeIn} 0.2s ease forwards;
`;

const DrawerPanel = styled.aside`
  width: 480px;
  max-width: 100%;
  height: 100vh;
  max-height: 100dvh;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.white};
  box-shadow: -8px 0 30px rgba(0, 0, 0, 0.14);
  display: flex;
  flex-direction: column;
  animation: ${slideFromRight} 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards;
`;

const DrawerHeader = styled.div`
  flex-shrink: 0;
  padding: 20px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray90};
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`;

const HeaderMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;

  span.item-type {
    ${fontSize("11px")}
    ${fontWeight("600")}
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.colors.blue30};
  }

  h3 {
    ${fontSize("17px")}
    ${fontWeight("600")}
    color: ${({ theme }) => theme.colors.heading};
    word-break: break-word;
  }
`;

const CloseBtn = styled.button`
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.gray100};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  & > svg {
    width: 14px;
    height: 14px;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.gray90};
  }
`;

const DrawerBody = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-gutter: stable;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.gray80};
    border-radius: 99px;
  }
`;

const StatusPill = styled.span`
  flex-shrink: 0;
  align-self: flex-start;
  display: inline-block;
  padding: 4px 10px;
  border-radius: 6px;
  ${fontSize("12px")}
  ${fontWeight("600")}
  color: ${({ theme, $inactive }) =>
    $inactive ? theme.colors.red30 : theme.colors.green30};
  background: ${({ theme, $inactive }) =>
    $inactive ? theme.colors.red100 : theme.colors.green100};
  border: 1px solid
    ${({ theme, $inactive }) =>
      $inactive ? theme.colors.red30 : theme.colors.green30};
`;

const DetailList = styled.div`
  flex-shrink: 0;
  border: 1px solid ${({ theme }) => theme.colors.gray90};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.white};
`;

const DetailRow = styled.div`
  display: grid;
  grid-template-columns: 155px minmax(0, 1fr);
  gap: 12px;
  padding: 11px 14px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray100};
  align-items: start;

  &:last-child {
    border-bottom: none;
  }

  .detail-label {
    ${fontSize("12px")}
    ${fontWeight("500")}
    color: ${({ theme }) => theme.colors.gray50};
  }

  .detail-value {
    ${fontSize("13px")}
    ${fontWeight("500")}
    color: ${({ theme }) => theme.colors.gray10};
    word-break: break-word;
  }
`;

const ChipList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;

  span {
    padding: 3px 8px;
    border-radius: 4px;
    ${fontSize("11px")}
    ${fontWeight("500")}
    background: ${({ theme }) => theme.colors.sidebar};
    color: ${({ theme }) => theme.colors.gray30};
    border: 1px solid ${({ theme }) => theme.colors.gray90};
  }
`;

const DrawerFooter = styled.div`
  flex-shrink: 0;
  padding: 16px 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.gray90};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: ${({ theme }) => theme.colors.white};
`;

const ActionGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const FooterBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 14px;
  border-radius: 6px;
  ${fontSize("13px")}
  ${fontWeight("500")}
  cursor: pointer;
  border: 1px solid
    ${({ theme, $variant }) =>
      $variant === "danger"
        ? theme.colors.red30
        : $variant === "primary"
          ? theme.colors.themeBtn
          : theme.colors.border};
  background: ${({ theme, $variant }) =>
    $variant === "danger"
      ? theme.colors.red100
      : $variant === "primary"
        ? theme.colors.themeBtn
        : theme.colors.white};
  color: ${({ theme, $variant }) =>
    $variant === "danger"
      ? theme.colors.red30
      : $variant === "primary"
        ? theme.colors.white
        : theme.colors.gray30};

  & > svg {
    width: 14px;
    height: 14px;
  }

  &:hover {
    opacity: 0.92;
  }
`;

const HIDDEN_KEYS = new Set(["isDeleted", "deletedAt", "deletedBy", "createdBy"]);

const CURRENCY_KEYS = new Set([
  "value",
  "amount",
  "costPrice",
  "sellingPrice",
  "annualTurnover",
  "contractValue",
  "purchaseValue",
  "grossSalary",
  "deductions",
  "netSalary",
]);

const DATE_KEYS = new Set([
  "foundedAt",
  "operationalSince",
  "closingDate",
  "scheduledDate",
  "eta",
  "dueDate",
  "generatedAt",
  "startDate",
  "endDate",
  "issueDate",
  "joiningDate",
  "effectiveFrom",
]);

const formatLabel = (key) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase())
    .trim();

const flattenToText = (obj) => {
  if (obj === null || obj === undefined) return "";
  if (typeof obj !== "object") return String(obj);
  if (Array.isArray(obj)) {
    return obj.map(flattenToText).filter(Boolean).join(", ");
  }
  return Object.entries(obj)
    .map(([k, v]) => {
      if (v === null || v === undefined || v === "") return "";
      if (typeof v === "object") return `${formatLabel(k)}: (${flattenToText(v)})`;
      return `${formatLabel(k)}: ${v}`;
    })
    .filter(Boolean)
    .join(" • ");
};

const formatValue = (key, value) => {
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "boolean") return value ? "Yes" : "No";

  if (Array.isArray(value)) {
    if (value.length === 0) return "-";
    if (typeof value[0] === "object") {
      return value.map((entry) => flattenToText(entry)).join(" | ");
    }
    return (
      <ChipList>
        {value.map((chip, idx) => (
          <span key={`${key}-${idx}`}>{String(chip)}</span>
        ))}
      </ChipList>
    );
  }

  if (typeof value === "object") {
    const text = flattenToText(value);
    return text || "-";
  }

  if (CURRENCY_KEYS.has(key) && !Number.isNaN(Number(value))) {
    return `₹ ${Number(value).toLocaleString("en-IN")}`;
  }

  if (DATE_KEYS.has(key)) {
    const parsed = moment(value);
    return parsed.isValid() ? parsed.format("MMM DD, YYYY") : String(value);
  }

  if (typeof value === "number") {
    return value.toLocaleString("en-IN");
  }

  return String(value);
};

export const PmsDetailsDrawer = ({
  isOpen,
  item,
  itemLabel = "Record",
  title,
  onClose,
  onEdit,
  onDelete,
}) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  const entries = Object.entries(item).filter(
    ([key]) => !HIDDEN_KEYS.has(key),
  );
  const statusVal = item.status || "";
  const isInactive = [
    "inactive",
    "closed lost",
    "delayed",
    "overdue",
    "unread",
    "irregular",
  ].includes(statusVal.toLowerCase());

  return (
    <Overlay onClick={onClose}>
      <DrawerPanel onClick={(e) => e.stopPropagation()}>
        <DrawerHeader>
          <HeaderMeta>
            <span className="item-type">{itemLabel} Details</span>
            <h3>{title}</h3>
          </HeaderMeta>
          <CloseBtn type="button" aria-label="Close" onClick={onClose}>
            <Cross />
          </CloseBtn>
        </DrawerHeader>

        <DrawerBody>
          {statusVal && (
            <StatusPill $inactive={isInactive}>{statusVal}</StatusPill>
          )}

          <DetailList>
            {entries.map(([key, value]) => (
              <DetailRow key={key}>
                <div className="detail-label">{formatLabel(key)}</div>
                <div className="detail-value">{formatValue(key, value)}</div>
              </DetailRow>
            ))}
          </DetailList>
        </DrawerBody>

        <DrawerFooter>
          <FooterBtn type="button" onClick={onClose}>
            Close
          </FooterBtn>
          <ActionGroup>
            {onDelete && (
              <FooterBtn
                type="button"
                $variant="danger"
                onClick={() => {
                  onClose();
                  onDelete(item);
                }}
              >
                <Delete />
                Delete
              </FooterBtn>
            )}
            {onEdit && (
              <FooterBtn
                type="button"
                $variant="primary"
                onClick={() => {
                  onClose();
                  onEdit(item);
                }}
              >
                <Edit />
                Edit
              </FooterBtn>
            )}
          </ActionGroup>
        </DrawerFooter>
      </DrawerPanel>
    </Overlay>
  );
};
