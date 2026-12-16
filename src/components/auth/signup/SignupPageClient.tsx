
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import AuthPromoPanel from "@/components/auth/shared/AuthPromoPanel";
import SignupFormPanel from "@/components/auth/signup/SignupFormPanel";
import type { SignupFormData } from "@/components/auth/signup/signup.types";
import { api, errorMessage } from "@/lib/api";
import { getNextPath, setSession, useSession } from "@/lib/session";

export default function SignupPage() {
  const session = useSession();
  const router = useRouter();

  // Also covers opening this page while already signed in.
  useEffect(() => {
    if (session) router.replace(getNextPath());
  }, [session, router]);

  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<SignupFormData>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Update form fields
  const handleChange = (
    field: keyof SignupFormData,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setMessage("");
  };

  // Registration form validation
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!formData.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreeToTerms) {
      setError("Please accept the Terms of Service and Privacy Policy.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await api.register(
        formData.email.trim(),
        formData.password,
        formData.fullName.trim()
      );
      setSession({ token: result.access_token, user: result.user });
    } catch (err) {
      setError(errorMessage(err));
      setSubmitting(false);
    }
  };

  // Social registration
  const handleSocialSignup = (provider: string) => {
    setError("");
    setMessage(`${provider} sign-up is not available yet. Please use your email address.`);
  };

  return (
    <main
      className="
        flex min-h-dvh w-full
        bg-[#12121f] text-white
      "
    >
      {/* ========================================
          LEFT SIDE — SIGN UP FORM
      ======================================== */}

      <SignupFormPanel
        formData={formData}
        onChange={handleChange}
        agreeToTerms={agreeToTerms}
        setAgreeToTerms={setAgreeToTerms}
        error={error}
        message={message}
        onClearStatus={() => {
          setError("");
          setMessage("");
        }}
        submitting={submitting}
        onSubmit={handleSubmit}
        onSocialSignup={handleSocialSignup}
      />

      <AuthPromoPanel variant="signup" />
    </main>
  );
}
