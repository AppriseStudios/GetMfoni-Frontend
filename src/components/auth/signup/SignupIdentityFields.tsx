"use client";

import Image from "next/image";
import type { SignupFormData } from "@/components/auth/signup/signup.types";
import { inputClass, inputWrapperClass, labelClass } from "@/components/auth/signup/signup-form.styles";

export default function SignupIdentityFields({
  formData, onChange,
}: {
  formData: SignupFormData;
  onChange: (field: keyof SignupFormData, value: string) => void;
}) {
  return (
    <>
            {/* Full Name */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="fullName"
                className={labelClass}
              >
                Full Name
              </label>

              <div className={inputWrapperClass}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#a7a5b2"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
                </svg>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(event) =>
                    onChange("fullName", event.target.value)
                  }
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className={labelClass}
              >
                Email Address
              </label>

              <div className={inputWrapperClass}>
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
                  value={formData.email}
                  onChange={(event) =>
                    onChange("email", event.target.value)
                  }
                  required
                  className={inputClass}
                />
              </div>
            </div>


    </>
  );
}
