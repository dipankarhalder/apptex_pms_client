import { useState } from "react";
import styled from "styled-components";
import { AdminManagePage } from "../system/AdminManagePage";
import {
  Configr,
  Settings,
  Subscription,
  User,
} from "../../../components/common/Icons";
import { paths } from "../../../config/paths";
import { Input } from "../../../shared/Input";
import { Dropdown } from "../../../shared/Dropdown";
import { Button } from "../../../shared/Button";
import { useToast } from "../../../hooks/elem/useToast";
import { useAuthStore } from "../../../store/authStore";
import { fontSize, fontWeight } from "../../../styles/mixins";

const SystemPageBody = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
`;

const Card = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.gray80};
  border-radius: 8px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  h3 {
    ${fontSize("14px")}
    ${fontWeight("600")}
    color: ${({ theme }) => theme.colors.heading};
  }

  p {
    ${fontSize("12px")}
    color: ${({ theme }) => theme.colors.gray50};
    line-height: 1.5;
  }
`;

const FormStack = styled.div`
  max-width: 560px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const ToggleRow = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border: 1px solid ${({ theme }) => theme.colors.gray90};
  border-radius: 6px;
  cursor: pointer;

  span {
    ${fontSize("13px")}
    ${fontWeight("500")}
    color: ${({ theme }) => theme.colors.gray20};
  }
`;

const PlanBadge = styled.span`
  align-self: flex-start;
  padding: 4px 10px;
  border-radius: 6px;
  ${fontSize("11px")}
  ${fontWeight("600")}
  color: ${({ theme }) => theme.colors.blue30};
  background: ${({ theme }) => theme.colors.blue100};
  border: 1px solid ${({ theme }) => theme.colors.blue30};
`;

const PriceText = styled.div`
  ${fontSize("24px")}
  ${fontWeight("700")}
  color: ${({ theme }) => theme.colors.heading};

  span {
    ${fontSize("12px")}
    ${fontWeight("500")}
    color: ${({ theme }) => theme.colors.gray50};
  }
`;

export const PmsPreferencesPage = () => {
  const { showToast } = useToast();
  const [currency, setCurrency] = useState("INR");
  const [dateFormat, setDateFormat] = useState("DD-MMM-YYYY");
  const [compactTable, setCompactTable] = useState(true);

  return (
    <AdminManagePage
      title="System Preferences"
      sectionLabel="Preferences"
      sectionIcon={<Configr />}
      sectionPath={paths.preferences}
    >
      <SystemPageBody>
        <Card>
          <h3>Workspace Display & Formatting</h3>
          <FormStack>
            <Dropdown
              label="Default Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              options={[
                { value: "INR", label: "INR (₹) — Indian Rupee" },
                { value: "USD", label: "USD ($) — US Dollar" },
                { value: "EUR", label: "EUR (€) — Euro" },
              ]}
            />
            <Dropdown
              label="Date Format"
              value={dateFormat}
              onChange={(e) => setDateFormat(e.target.value)}
              options={[
                { value: "DD-MMM-YYYY", label: "DD-MMM-YYYY" },
                { value: "MMM DD, YYYY", label: "MMM DD, YYYY" },
                { value: "YYYY-MM-DD", label: "YYYY-MM-DD" },
              ]}
            />
            <ToggleRow>
              <span>Use compact table rows</span>
              <input
                type="checkbox"
                checked={compactTable}
                onChange={(e) => setCompactTable(e.target.checked)}
              />
            </ToggleRow>
            <Button
              type="button"
              onClick={() =>
                showToast({
                  type: "success",
                  title: "Preferences saved",
                  description: "Workspace display settings updated.",
                })
              }
            >
              Save Preferences
            </Button>
          </FormStack>
        </Card>
      </SystemPageBody>
    </AdminManagePage>
  );
};

export const PmsSettingsPage = () => {
  const { showToast } = useToast();
  const [workspaceName, setWorkspaceName] = useState("Apptex Cement & PMS");
  const [autoReorderAlert, setAutoReorderAlert] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);

  return (
    <AdminManagePage
      title="Workspace Settings"
      sectionLabel="Settings"
      sectionIcon={<Settings />}
      sectionPath={paths.settings}
    >
      <SystemPageBody>
        <Card>
          <h3>General PMS Configuration</h3>
          <FormStack>
            <Input
              label="Workspace Title"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
            />
            <ToggleRow>
              <span>Enable low-stock reorder alerts</span>
              <input
                type="checkbox"
                checked={autoReorderAlert}
                onChange={(e) => setAutoReorderAlert(e.target.checked)}
              />
            </ToggleRow>
            <ToggleRow>
              <span>Send invoice due reminders</span>
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
              />
            </ToggleRow>
            <Button
              type="button"
              onClick={() =>
                showToast({
                  type: "success",
                  title: "Settings updated",
                  description: "General PMS configuration saved.",
                })
              }
            >
              Update Settings
            </Button>
          </FormStack>
        </Card>
      </SystemPageBody>
    </AdminManagePage>
  );
};

export const PmsSubscriptionPage = () => {
  const { showToast } = useToast();

  return (
    <AdminManagePage
      title="Subscription & Billing Plan"
      sectionLabel="Subscription"
      sectionIcon={<Subscription />}
      sectionPath={paths.subscription}
    >
      <SystemPageBody>
        <CardsGrid>
          <Card>
            <PlanBadge>Current Plan</PlanBadge>
            <h3>Enterprise PMS Suite</h3>
            <PriceText>
              ₹ 14,999 <span>/ month</span>
            </PriceText>
            <p>
              Includes unlimited companies, warehouses, product SKUs, project
              tracking, and resource management seats.
            </p>
            <Button
              type="button"
              onClick={() =>
                showToast({
                  type: "info",
                  title: "Enterprise Plan Active",
                  description: "Next renewal scheduled for March 01, 2026.",
                })
              }
            >
              Manage Billing
            </Button>
          </Card>

          <Card>
            <PlanBadge>Usage Summary</PlanBadge>
            <h3>Active Workspace Quotas</h3>
            <p>Companies: 2 / Unlimited</p>
            <p>Warehouses: 4 / Unlimited</p>
            <p>Team Members: 6 / 50 Seats</p>
            <p>Storage Used: 1.4 GB / 100 GB</p>
          </Card>
        </CardsGrid>
      </SystemPageBody>
    </AdminManagePage>
  );
};

export const PmsProfilePage = () => {
  const { showToast } = useToast();
  const { currentUser, isUsername, isEmail } = useAuthStore();
  const [displayName, setDisplayName] = useState(
    currentUser?.name || isUsername || "Workspace User",
  );

  return (
    <AdminManagePage
      title="User Profile"
      sectionLabel="Profile"
      sectionIcon={<User />}
      sectionPath={paths.profile}
    >
      <SystemPageBody>
        <Card>
          <h3>Account Information</h3>
          <FormStack>
            <Input
              label="Full Name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
            <Input
              label="Username"
              value={currentUser?.username || isUsername || ""}
              readOnly
            />
            <Input
              label="Email Address"
              value={currentUser?.email || isEmail || ""}
              readOnly
            />
            <Button
              type="button"
              onClick={() =>
                showToast({
                  type: "success",
                  title: "Profile saved",
                  description: `Updated display profile for ${displayName}.`,
                })
              }
            >
              Save Profile
            </Button>
          </FormStack>
        </Card>
      </SystemPageBody>
    </AdminManagePage>
  );
};
