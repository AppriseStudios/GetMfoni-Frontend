
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import AuthPromoPanel from "@/components/auth/shared/AuthPromoPanel";
import SigninFormClient from "@/components/auth/signin/SigninFormClient";
import { api, errorMessage } from "@/lib/api";
import { getNextPath, setSession, useSession } from "@/lib/session";

export default function LoginPage() {
  const session = useSession();
  const router = useRouter();

  // Also covers opening this page while already signed in.
  useEffect(() => {
    if (session) router.replace(getNextPath());
  }, [session, router]);

  const [submitting, setSubmitting] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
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

    setSubmitting(true);
    try {
      const result = await api.login(email.trim(), password);
      setSession({ token: result.access_token, user: result.user });
    } catch (err) {
      setError(errorMessage(err));
      setSubmitting(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    setError("");
    setMessage(`${provider} sign-in is not available yet. Please use your email and password.`);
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
        submitting={submitting}
        onSubmit={handleSubmit}
        onSocialLogin={handleSocialLogin}
      />

      <AuthPromoPanel variant="signin" />
    </main>
  );
}
