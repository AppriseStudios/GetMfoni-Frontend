"use client";

import Link from "next/link";
import AuthLogo from "@/components/auth/shared/AuthLogo";
import SignupIdentityFields from "@/components/auth/signup/SignupIdentityFields";
import SignupPasswordFields from "@/components/auth/signup/SignupPasswordFields";
import SignupSocialOptions from "@/components/auth/signup/SignupSocialOptions";
import type { SignupFormData } from "@/components/auth/signup/signup.types";

interface SignupFormPanelProps {
  formData: SignupFormData;
  onChange: (field: keyof SignupFormData, value: string) => void;
  agreeToTerms: boolean;
  setAgreeToTerms: (value: boolean) => void;
  error: string;
  message: string;
  onClearStatus: () => void;
  submitting: boolean;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onSocialSignup: (provider: string) => void;
}

export default function SignupFormPanel({
  formData, onChange, agreeToTerms, setAgreeToTerms, error, message,
  submitting, onSubmit, onSocialSignup, onClearStatus,
}: SignupFormPanelProps) {
  return (
      <section
        className="
          relative isolate flex w-full
          shrink-0 flex-col overflow-hidden
          bg-[#16162a]
          px-6 py-8
          sm:px-10 sm:py-10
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

        <div className="relative z-10 mx-auto w-full max-w-[452px]">

          <div className="pb-8 xl:pb-10"><AuthLogo /></div>

          {/* ========================================
              WELCOME HEADING
          ======================================== */}

          <div className="flex flex-col gap-3 pb-7">
            <h1
              className="
                text-[28px] font-bold leading-[1.25]
                sm:text-[32px]
                xl:text-[36px] xl:leading-[45px]
              "
            >
              Create your{" "}
              <span className="text-[#c084fc]">
                account
              </span>
            </h1>

            <p
              className="
                text-[14px] font-normal
                leading-6 text-[#a7a5b2]
                sm:text-[16px] sm:leading-[26px]
              "
            >
              Join GetMfoni and turn your music into
              stunning visual stories.
            </p>
          </div>

          {/* ========================================
              REGISTRATION FORM
          ======================================== */}

          <form
            onSubmit={onSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            <SignupIdentityFields formData={formData} onChange={onChange} />

            <SignupPasswordFields formData={formData} onChange={onChange} />

            {/* ========================================
                TERMS AND CONDITIONS
            ======================================== */}

            <div className="flex items-start gap-3">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                checked={agreeToTerms}
                onChange={(event) => {
                  setAgreeToTerms(event.target.checked);
                  onClearStatus();
                }}
                required
                className="
                  mt-[3px] size-4 shrink-0
                  cursor-pointer rounded
                  accent-[#783bdb]
                "
              />

              <div className="text-[12px] leading-5 text-[#a7a5b2]">
                <label htmlFor="terms" className="cursor-pointer">
                  I agree to the{" "}
                </label>

                <Link
                  href="/terms"
                  className="
                    font-medium text-[#c084fc]
                    transition-colors hover:text-white
                  "
                >
                  Terms of Service
                </Link>

                {" "}and{" "}

                <Link
                  href="/privacy"
                  className="
                    font-medium text-[#c084fc]
                    transition-colors hover:text-white
                  "
                >
                  Privacy Policy
                </Link>
                .
              </div>
            </div>

            {/* Validation error */}
            {error && (
              <div
                role="alert"
                className="
                  rounded-[10px]
                  border border-red-500/30
                  bg-red-500/10 px-4 py-3
                  text-[13px] text-red-400
                "
              >
                {error}
              </div>
            )}

            {/* ========================================
                CREATE ACCOUNT BUTTON
            ======================================== */}

            <button
              type="submit"
              disabled={submitting}
              className="
                flex h-14 w-full cursor-pointer
                items-center justify-center gap-2
                rounded-[50px]
                bg-[linear-gradient(90deg,#38bdf8_0%,#818cf8_35%,#c026d3_70%,#ec4899_100%)]
                text-[16px] font-semibold
                leading-6 text-white
                disabled:cursor-not-allowed disabled:opacity-60
                transition-all duration-300
                hover:brightness-110
                active:scale-[0.98]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#c084fc]
              "
            >
              {submitting ? "Creating account..." : "Create Account"}
              {!submitting && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <SignupSocialOptions onSocialSignup={onSocialSignup} />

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
              LOGIN LINK
          ======================================== */}

          <div className="pt-8 text-center">
            <p className="text-[14px] leading-5 text-[#a7a5b2]">
              Already have an account?{" "}

              <Link
                  href="/signin"
                className="
                  font-semibold text-[#c084fc]
                  transition-colors hover:text-white
                "
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </section>
  );
}
