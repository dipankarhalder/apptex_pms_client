import { useState } from "react";
import styled from "styled-components";
import { Input } from "../../../../shared/Input";
import { Dropdown } from "../../../../shared/Dropdown";
import { Button } from "../../../../shared/Button";
import { useToast } from "../../../../hooks/elem/useToast";
import { fontSize, fontWeight } from "../../../../styles/mixins";

const Wrap = styled.div`
  padding: 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
`;

const Card = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.gray80};
  border-radius: 8px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  h3 {
    ${fontSize("14px")}
    ${fontWeight("600")}
    color: ${({ theme }) => theme.colors.heading};
  }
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
    fontWeight: 500;
    color: ${({ theme }) => theme.colors.gray20};
  }
`;

export const ListSettings = () => {
  const { showToast } = useToast();
  const [defaultSource, setDefaultSource] = useState("website");
  const [gstRate, setGstRate] = useState("18");
  const [autoAssign, setAutoAssign] = useState(true);
  const [followUpReminder, setFollowUpReminder] = useState(true);

  return (
    <Wrap>
      <Card>
        <h3>Lead & Pipeline Defaults</h3>
        <Dropdown
          label="Default Lead Source"
          value={defaultSource}
          onChange={(e) => setDefaultSource(e.target.value)}
          options={[
            { value: "website", label: "Website" },
            { value: "phone", label: "Phone" },
            { value: "email", label: "Email" },
            { value: "whatsapp", label: "Whatsapp" },
            { value: "reference", label: "Reference" },
          ]}
        />
        <ToggleRow>
          <span>Auto-assign new leads round-robin</span>
          <input
            type="checkbox"
            checked={autoAssign}
            onChange={(e) => setAutoAssign(e.target.checked)}
          />
        </ToggleRow>
        <ToggleRow>
          <span>Send daily follow-up reminders</span>
          <input
            type="checkbox"
            checked={followUpReminder}
            onChange={(e) => setFollowUpReminder(e.target.checked)}
          />
        </ToggleRow>
      </Card>

      <Card>
        <h3>CRM Billing Configuration</h3>
        <Input
          label="Default GST Rate (%)"
          type="number"
          value={gstRate}
          onChange={(e) => setGstRate(e.target.value)}
        />
        <Button
          type="button"
          onClick={() =>
            showToast({
              type: "success",
              title: "CRM settings saved",
              description: `Default source: ${defaultSource}, GST: ${gstRate}%.`,
            })
          }
        >
          Save CRM Settings
        </Button>
      </Card>
    </Wrap>
  );
};
