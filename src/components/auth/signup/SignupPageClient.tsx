
"use client";

import { useState, type FormEvent } from "react";

import AuthPromoPanel from "@/components/auth/shared/AuthPromoPanel";
import SignupFormPanel from "@/components/auth/signup/SignupFormPanel";
import type { SignupFormData } from "@/components/auth/signup/signup.types";







export default function SignupPage() {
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
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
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

    // Connect your registration API here.

    setMessage(
      "Validation successful. Registration API is not connected yet."
    );
  };

  // Social registration
  const handleSocialSignup = (provider: string) => {
    setError("");
    setMessage(`${provider} registration is not connected yet.`);

    // Connect OAuth provider here.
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
        onSubmit={handleSubmit}
        onSocialSignup={handleSocialSignup}
      />

      <AuthPromoPanel variant="signup" />
    </main>
  );
}
