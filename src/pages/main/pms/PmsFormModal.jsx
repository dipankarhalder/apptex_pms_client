import { useState } from "react";
import styled from "styled-components";
import { Cross } from "../../../components/common/Icons";
import { Input } from "../../../shared/Input";
import { Dropdown } from "../../../shared/Dropdown";
import { Button } from "../../../shared/Button";
import { borderRadius, fontSize, fontWeight } from "../../../styles/mixins";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100vh;
  padding: 16px;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

const ModalCard = styled.div`
  position: relative;
  width: 560px;
  max-width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.white};
  ${borderRadius("10px")}
  box-shadow: ${({ theme }) => theme.colors.shadow1};
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray90};

  h3 {
    ${fontSize("15px")}
    ${fontWeight("600")}
    color: ${({ theme }) => theme.colors.heading};
  }
`;

const CloseBtn = styled.button`
  width: 30px;
  height: 30px;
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

const FormBody = styled.form`
  padding: 20px;
  display: flex;
  flex-direction: column;
`;

const FieldsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 14px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }

  .full-span {
    grid-column: 1 / -1;
  }
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.colors.gray90};
`;

const CancelButton = styled.button`
  padding: 10px 16px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.gray30};
  ${fontSize("14px")}
  ${fontWeight("500")}
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.gray100};
  }
`;

const buildInitialFormState = (fields, initialValues) => {
  const state = {};
  for (const field of fields) {
    const raw = initialValues?.[field.name];
    if (raw !== undefined && raw !== null) {
      state[field.name] =
        field.type === "date" && typeof raw === "string"
          ? raw.slice(0, 10)
          : String(raw);
    } else if (field.defaultValue !== undefined) {
      state[field.name] = String(field.defaultValue);
    } else if (field.type === "select" && field.options?.length > 0) {
      state[field.name] = String(field.options[0].value);
    } else {
      state[field.name] = "";
    }
  }
  return state;
};

export const PmsFormModal = ({
  isOpen,
  title,
  fields = [],
  initialValues = null,
  submitLabel = "Save",
  onClose,
  onSubmit,
}) => {
  if (!isOpen) return null;

  return (
    <PmsFormModalContent
      key={
        initialValues?.id ||
        initialValues?.employeeId ||
        initialValues?.date ||
        initialValues?.code ||
        "create"
      }
      title={title}
      fields={fields}
      initialValues={initialValues}
      submitLabel={submitLabel}
      onClose={onClose}
      onSubmit={onSubmit}
    />
  );
};

const PmsFormModalContent = ({
  title,
  fields,
  initialValues,
  submitLabel,
  onClose,
  onSubmit,
}) => {
  const [values, setValues] = useState(() =>
    buildInitialFormState(fields, initialValues),
  );
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};

    for (const field of fields) {
      const val = values[field.name];
      if (field.required && (!val || !String(val).trim())) {
        nextErrors[field.name] = { message: `${field.label} is required` };
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const parsed = {};
    for (const field of fields) {
      const val = values[field.name];
      if (field.type === "number") {
        parsed[field.name] = val === "" ? 0 : Number(val);
      } else if (field.type === "boolean") {
        parsed[field.name] = val === "true" || val === true;
      } else {
        parsed[field.name] = typeof val === "string" ? val.trim() : val;
      }
    }

    setIsSaving(true);
    try {
      await onSubmit(parsed);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Overlay onClick={onClose}>
      <ModalCard onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <h3>{title}</h3>
          <CloseBtn type="button" aria-label="Close" onClick={onClose}>
            <Cross />
          </CloseBtn>
        </ModalHeader>

        <FormBody onSubmit={handleFormSubmit} noValidate>
          <FieldsGrid>
            {fields.map((field) => {
              const wrapperClass = field.fullWidth ? "full-span" : undefined;

              if (field.type === "select" || field.type === "boolean") {
                const selectOptions =
                  field.type === "boolean"
                    ? [
                        { value: "true", label: "Yes" },
                        { value: "false", label: "No" },
                      ]
                    : field.options || [];

                return (
                  <div key={field.name} className={wrapperClass}>
                    <Dropdown
                      label={field.label}
                      name={field.name}
                      value={values[field.name] ?? ""}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      options={selectOptions}
                      required={field.required}
                      error={errors[field.name]}
                    />
                  </div>
                );
              }

              return (
                <div key={field.name} className={wrapperClass}>
                  <Input
                    label={field.label}
                    name={field.name}
                    type={field.type || "text"}
                    placeholder={field.placeholder || ""}
                    value={values[field.name] ?? ""}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    required={field.required}
                    error={errors[field.name]}
                  />
                </div>
              );
            })}
          </FieldsGrid>

          <ModalFooter>
            <CancelButton type="button" onClick={onClose}>
              Cancel
            </CancelButton>
            <Button type="submit" loading={isSaving} disabled={isSaving}>
              {submitLabel}
            </Button>
          </ModalFooter>
        </FormBody>
      </ModalCard>
    </Overlay>
  );
};
