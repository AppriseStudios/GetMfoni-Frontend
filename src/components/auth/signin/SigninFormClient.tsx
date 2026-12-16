"use client";

import type { Dispatch, FormEvent, SetStateAction } from "react";
import Link from "next/link";
import AuthLogo from "@/components/auth/shared/AuthLogo";
import SigninCredentialsForm from "@/components/auth/signin/SigninCredentialsForm";
import SigninSocialOptions from "@/components/auth/signin/SigninSocialOptions";



interface SigninFormClientProps {
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
  password: string;
  setPassword: Dispatch<SetStateAction<string>>;
  showPassword: boolean;
  setShowPassword: Dispatch<SetStateAction<boolean>>;
  error: string;
  setError: Dispatch<SetStateAction<string>>;
  message: string;
  setMessage: Dispatch<SetStateAction<string>>;
  submitting: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onSocialLogin: (provider: string) => void;
}

export default function SigninFormClient({
  email, setEmail, password, setPassword, showPassword, setShowPassword,
  error, setError, message, setMessage, submitting, onSubmit, onSocialLogin,
}: SigninFormClientProps) {
  return (
      <section
        className="
          relative isolate flex w-full
          shrink-0 flex-col overflow-hidden
          bg-[#16162a]
          px-6 py-8
          sm:px-10 sm:py-12
          lg:w-[480px] lg:px-10
          xl:w-[580px] xl:px-16
        "
      >
        {/* Bottom purple glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-[86.4px] -left-[86.4px]
            -z-10 size-[288px]
            rounded-full blur-[40px]
            bg-[radial-gradient(circle,rgba(168,85,247,0.25)_0%,transparent_70%)]
          "
        />

        <div
          className="
            relative z-10 mx-auto
            w-full max-w-[452px]
          "
        >
          <div className="pb-10 xl:pb-14"><AuthLogo /></div>

          {/* ========================================
              WELCOME HEADING
          ======================================== */}

          <div className="flex flex-col gap-3 pb-8">
            <h1
              className="
                text-[28px] font-bold leading-[1.25]
                sm:text-[32px]
                xl:text-[36px] xl:leading-[45px]
              "
            >
              Welcome to{" "}
              <span className="text-[#c084fc]">
                GetMfoni
              </span>
            </h1>

            <p
              className="
                text-[14px] font-normal
                leading-[24px] text-[#a7a5b2]
                sm:text-[16px] sm:leading-[26px]
              "
            >
              Create professional music videos, lyric videos,
              visualizers and more.
            </p>
          </div>

          {/* ========================================
              LOGIN FORM
          ======================================== */}

          <SigninCredentialsForm
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            error={error}
            setError={setError}
            setMessage={setMessage}
            submitting={submitting}
            onSubmit={onSubmit}
          />

          <SigninSocialOptions onSocialLogin={onSocialLogin} />

          {/* Integration status */}
          {message && (
            <p
              role="status"
              className="
                mt-4 rounded-[10px]
                border border-[#783bdb]/30
                bg-[#783bdb]/10
                px-4 py-3 text-[13px]
                text-[#c084fc]
              "
            >
              {message}
            </p>
          )}

          {/* ========================================
              SIGN UP LINK
          ======================================== */}

          <div className="pt-10 text-center">
            <p className="text-[14px] leading-5 text-[#a7a5b2]">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="
                  font-semibold text-[#c084fc]
                  transition-colors hover:text-white
                "
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </section>
  );
}
