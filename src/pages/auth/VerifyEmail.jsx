import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { Email } from "../../components/common/Icons";
import { paths } from "../../config/paths";
import { Input } from "../../shared/Input";
import { Button } from "../../shared/Button";
import { emailSchema } from "../../validation/schema";
import { useToast } from "../../hooks/elem/useToast";
import { useAuthStore } from "../../store/authStore";
import {
  Form,
  AppPageMainText,
  AppInputField,
  InfoText,
  AppButtonField,
  AppPageLink,
  Link,
} from "./style";

export const VerifyEmailPage = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { setEmail, checkEmailExists } = useAuthStore();
  const [isPending, setIsPending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(emailSchema),
    mode: "onChange",
    defaultValues: { email: "" },
  });

  const onSubmit = async (data) => {
    setIsPending(true);
    try {
      setEmail(data.email);
      const exists = await checkEmailExists(data.email);

      if (exists) {
        showToast({
          type: "success",
          title: "Email verified",
          description: "Please enter your password to continue.",
        });
        navigate(paths.login);
      } else {
        showToast({
          type: "info",
          title: "New email address",
          description: "Please create an account to continue.",
        });
        navigate(paths.register);
      }
    } catch (err) {
      showToast({
        type: "error",
        title: "Verification failed",
        description: err?.message || "Could not verify email.",
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)} noValidate>
      <AppPageMainText>
        <h1>Sign in to your account</h1>
        <p>Continue your session by logging in</p>
      </AppPageMainText>
      <AppInputField>
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="example@gmail.com"
          {...register("email")}
          required
          error={errors.email}
          leftIcon={<Email />}
        />
        <InfoText>
          <p>
            You may use either your personal or official email address to sign
            in or register a new uesr.
          </p>
        </InfoText>
      </AppInputField>
      <AppPageLink>
        <Link to="/">Forgot password?</Link>
      </AppPageLink>
      <AppButtonField>
        <Button
          type="submit"
          fullWidth
          disabled={isSubmitting || !!errors.email}
          loading={isPending}
        >
          Continue
        </Button>
      </AppButtonField>
    </Form>
  );
};
