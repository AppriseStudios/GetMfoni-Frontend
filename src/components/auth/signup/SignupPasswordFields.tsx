"use client";

import { useState } from "react";
import Image from "next/image";
import type { SignupFormData } from "@/components/auth/signup/signup.types";
import { inputClass, inputWrapperClass, labelClass } from "@/components/auth/signup/signup-form.styles";

export default function SignupPasswordFields({
  formData, onChange,
}: {
  formData: SignupFormData;
  onChange: (field: keyof SignupFormData, value: string) => void;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const passwordChecks = [
    formData.password.length >= 8,
    /[a-z]/.test(formData.password) && /[A-Z]/.test(formData.password),
    /[0-9]/.test(formData.password),
    /[^A-Za-z0-9\s]/.test(formData.password),
  ];
  const passwordStrength = passwordChecks.filter(Boolean).length;
  const strengthLabels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];
  const strengthColors = ["#ef4444", "#ef4444", "#f59e0b", "#38bdf8", "#22c55e"];

  return (
    <>
            {/* Password */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className={labelClass}
              >
                Password
              </label>

              <div className={inputWrapperClass}>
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
                  autoComplete="new-password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={(event) =>
                    onChange("password", event.target.value)
                  }
                  aria-describedby="password-hint"
                  minLength={8}
                  required
                  className={inputClass}
                />

                <button
                  type="button"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  aria-pressed={showPassword}
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  className="
                    relative flex size-7 shrink-0
                    cursor-pointer items-center justify-center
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

              {/* Password strength indicator */}
              <div className="flex gap-1.5 pt-1">
                {[1, 2, 3, 4].map((level) => (
                  <span
                    key={level}
                    className="
                      h-1 flex-1 rounded-full
                      transition-colors duration-300
                    "
                    style={{
                      backgroundColor:
                        formData.password &&
                        level <= passwordStrength
                          ? strengthColors[passwordStrength]
                          : "#30303d",
                    }}
                  />
                ))}
              </div>

              <div
                id="password-hint"
                className="
                  flex flex-wrap items-center
                  justify-between gap-1
                "
              >
                <span className="text-[11px] leading-4 text-[#a7a5b2]">
                  Use at least 8 characters.
                </span>

                {formData.password && (
                  <span
                    aria-live="polite"
                    className="text-[11px] font-medium"
                    style={{
                      color: strengthColors[passwordStrength],
                    }}
                  >
                    {strengthLabels[passwordStrength]}
                  </span>
                )}
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="confirmPassword"
                className={labelClass}
              >
                Confirm Password
              </label>

              <div
                className={`
                  ${inputWrapperClass}
                  ${
                    formData.confirmPassword &&
                    formData.password !== formData.confirmPassword
                      ? "!border-red-500/60"
                      : ""
                  }
                `}
              >
                <Image
                  src="/icons/auth/lock.svg"
                  alt=""
                  width={16}
                  height={17}
                  className="shrink-0"
                />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={
                    showConfirmPassword ? "text" : "password"
                  }
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(event) =>
                    onChange(
                      "confirmPassword",
                      event.target.value
                    )
                  }
                  required
                  className={inputClass}
                />

                <button
                  type="button"
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirmed password"
                      : "Show confirmed password"
                  }
                  aria-pressed={showConfirmPassword}
                  onClick={() =>
                    setShowConfirmPassword(
                      (previous) => !previous
                    )
                  }
                  className="
                    relative flex size-7 shrink-0
                    cursor-pointer items-center justify-center
                  "
                >
                  <Image
                    src="/icons/auth/eye.svg"
                    alt=""
                    width={17}
                    height={13}
                  />

                  {showConfirmPassword && (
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

              {/* Password matching feedback */}
              {formData.confirmPassword && (
                <p
                  aria-live="polite"
                  className={`
                    text-[12px] leading-4
                    ${
                      formData.password === formData.confirmPassword
                        ? "text-green-400"
                        : "text-red-400"
                    }
                  `}
                >
                  {formData.password === formData.confirmPassword
                    ? "Passwords match."
                    : "Passwords do not match."}
                </p>
              )}
            </div>
    </>
  );
}
