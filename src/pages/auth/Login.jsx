import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Email, Pass } from "../../components/common/Icons";
import { Password } from "../../shared/Password";
import { Button } from "../../shared/Button";
import { loginSchema } from "../../validation/schema";
import { useToast } from "../../hooks/elem/useToast";
import { useAuthStore } from "../../store/authStore";
import {
  Form,
  AppPageMainText,
  AppInputField,
  AppShowingEmail,
  AppShowingEmailTop,
  AppShowingEmailBottom,
  AppButtonField,
} from "./style";

export const LoginPage = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { isEmail, loginUser } = useAuthStore();
  const [isPending, setIsPending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: "onChange",
    defaultValues: { password: "" },
  });

  const showErrorToast = (err) => {
    const description = err?.message || "Something went wrong";
    showToast({ type: "error", title: "Login failed", description });
  };

  const onSubmit = async (data) => {
    setIsPending(true);
    try {
      const user = await loginUser({
        email: isEmail,
        password: data.password,
      });
      showToast({
        type: "success",
        title: "Successfully logged-in",
        description: `Welcome back, ${user.name}!`,
      });
      navigate(`/${user.username}`);
    } catch (err) {
      showErrorToast(err);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)} noValidate>
      <AppPageMainText>
        <h1>Confirm your password</h1>
        <p>Please enter your password to proceed</p>
      </AppPageMainText>
      <AppInputField>
        <AppShowingEmail>
          <AppShowingEmailTop>
            <p>Your email address</p>
          </AppShowingEmailTop>
          <AppShowingEmailBottom>
            <Email />
            <p>{isEmail}</p>
          </AppShowingEmailBottom>
        </AppShowingEmail>
      </AppInputField>
      <AppInputField>
        <Password
          label="Password"
          name="password"
          {...register("password")}
          required
          error={errors.password}
          leftIcon={<Pass />}
        />
      </AppInputField>
      <AppButtonField>
        <Button
          type="submit"
          fullWidth
          disabled={isSubmitting || !!errors.password}
          loading={isPending}
        >
          Login to access
        </Button>
      </AppButtonField>
    </Form>
  );
};
