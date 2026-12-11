
"use client";

import { useState, type FormEvent } from "react";

import AuthPromoPanel from "@/components/auth/shared/AuthPromoPanel";
import SigninFormClient from "@/components/auth/signin/SigninFormClient";









export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    // Connect your authentication API here.
    setMessage("Authentication integration is not connected yet.");
  };

  const handleSocialLogin = (provider: string) => {
    setError("");
    setMessage(`${provider} login is not connected yet.`);

    // Connect the respective OAuth provider here.
  };

  return (
    <main
      className="
        flex min-h-dvh w-full
        bg-[#12121f] text-white
      "
    >
      {/* ========================================
          LEFT SIDE — LOGIN FORM
      ======================================== */}

      <SigninFormClient
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        error={error}
        setError={setError}
        message={message}
        setMessage={setMessage}
        onSubmit={handleSubmit}
        onSocialLogin={handleSocialLogin}
      />

      <AuthPromoPanel variant="signin" />
    </main>
  );
}
