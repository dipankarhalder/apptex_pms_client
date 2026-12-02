import { useState } from "react";
import styled from "styled-components";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Input } from "../../shared/Input";
import { Dropdown } from "../../shared/Dropdown";
import { Button } from "../../shared/Button";
import { useToast } from "../../hooks/elem/useToast";
import { addCompanySchema } from "../../validation/schema";
import { useCompanyStore } from "../../store/companyStore";

export const AppCompanyForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const AppBtnCoverItems = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  margin-top: 6px;
`;

export const AppCancelBtn = styled.button`
  padding: 10px 18px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.gray30};
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background: ${({ theme }) => theme.colors.gray100};
  }
`;

export const AddCompanyForm = ({ closeBtn }) => {
  const dropdownvalue = [
    { value: "Private", label: "Private" },
    { value: "Public", label: "Public" },
    { value: "Government", label: "Government" },
    { value: "Non-Profit", label: "Non-Profit" },
  ];

  const { showToast } = useToast();
  const addCompany = useCompanyStore((state) => state.addCompany);
  const [isPending, setIsPending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(addCompanySchema),
    mode: "onChange",
    defaultValues: { name: "" },
  });

  const onSubmit = async (data) => {
    setIsPending(true);
    try {
      await addCompany(data);
      showToast({
        type: "success",
        title: "Successfully company created",
        description: `${data.name} has been saved to Supabase.`,
      });
      closeBtn();
    } catch (err) {
      showToast({
        type: "error",
        title: "Error",
        description: err?.message || "Something went wrong",
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <AppCompanyForm onSubmit={handleSubmit(onSubmit)} noValidate>
      <Input
        label="Company Name"
        name="name"
        {...register("name")}
        required
        error={errors.name}
      />
      <Input
        label="Company Code"
        name="code"
        {...register("code")}
        required
        error={errors.code}
      />
      <Dropdown
        label="Select type of company"
        name="type"
        options={dropdownvalue}
        {...register("type")}
        required
        error={errors.type}
      />
      <AppBtnCoverItems>
        <Button
          type="submit"
          fullWidth
          disabled={isSubmitting}
          loading={isPending}
        >
          Create
        </Button>
        <AppCancelBtn type="button" onClick={() => closeBtn()}>
          Cancel
        </AppCancelBtn>
      </AppBtnCoverItems>
    </AppCompanyForm>
  );
};
