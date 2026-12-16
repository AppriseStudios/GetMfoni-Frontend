"use client";

import type { Dispatch, FormEvent, SetStateAction } from "react";
import Image from "next/image";
import Link from "next/link";

export default function SigninCredentialsForm({
  email, setEmail, password, setPassword, showPassword, setShowPassword,
  error, setError, setMessage, submitting, onSubmit,
}: {
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
  password: string;
  setPassword: Dispatch<SetStateAction<string>>;
  showPassword: boolean;
  setShowPassword: Dispatch<SetStateAction<boolean>>;
  error: string;
  setError: Dispatch<SetStateAction<string>>;
  setMessage: Dispatch<SetStateAction<string>>;
  submitting: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
          <form onSubmit={onSubmit} noValidate>
            {/* Email Address */}
            <div className="flex flex-col gap-2 pb-5">
              <label
                htmlFor="email"
                className="text-[14px] font-semibold leading-5"
              >
                Email Address
              </label>

              <div
                className="
                  flex h-12 items-center gap-3
                  rounded-[10px]
                  border border-[#30303d]
                  bg-[#1d1d29] px-4
                  transition-colors
                  focus-within:border-[#783bdb]
                "
              >
                <Image
                  src="/icons/auth/email.svg"
                  alt=""
                  width={16}
                  height={14}
                  className="shrink-0"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                    setMessage("");
                  }}
                  required
                  className="
                    h-full min-w-0 flex-1
                    bg-transparent text-[14px]
                    leading-5 text-white outline-none
                    placeholder:text-[#a7a5b2]
                  "
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2 pb-7">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="password"
                  className="text-[14px] font-semibold leading-5"
                >
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className="
                    text-[14px] leading-5
                    text-[#783bdb]
                    transition-colors hover:text-[#c084fc]
                  "
                >
                  Forgot password?
                </Link>
              </div>

              <div
                className="
                  flex h-12 items-center gap-3
                  rounded-[10px]
                  border border-[#30303d]
                  bg-[#1d1d29] px-4
                  transition-colors
                  focus-within:border-[#783bdb]
                "
              >
                <Image
                  src="/icons/auth/lock.svg"
                  alt=""
                  width={16}
                  height={17}
                  className="shrink-0"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                    setMessage("");
                  }}
                  required
                  className="
                    h-full min-w-0 flex-1
                    bg-transparent text-[14px]
                    leading-5 text-white outline-none
                    placeholder:text-[#a7a5b2]
                  "
                />

                {/* Password visibility toggle */}
                <button
                  type="button"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((previous) => !previous)}
                  className="
                    relative flex size-[18px]
                    shrink-0 cursor-pointer
                    items-center justify-center
                  "
                >
                  <Image
                    src="/icons/auth/eye.svg"
                    alt=""
                    width={17}
                    height={13}
                  />

                  {showPassword && (
                    <span
                      aria-hidden="true"
                      className="
                        absolute h-[1.5px] w-5
                        rotate-45 rounded-full
                        bg-[#a7a5b2]
                      "
                    />
                  )}
                </button>
              </div>
            </div>

            {/* Validation error */}
            {error && (
              <div
                role="alert"
                className="
                  mb-4 rounded-[10px]
                  border border-red-500/30
                  bg-red-500/10 px-4 py-3
                  text-[13px] text-red-400
                "
              >
                {error}
              </div>
            )}

            {/* Sign In button */}
            <button
              type="submit"
              disabled={submitting}
              className="
                flex h-14 w-full cursor-pointer
                items-center justify-center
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
              {submitting ? "Signing in..." : "Sign In →"}
            </button>
          </form>
  );
}
