
"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const ICONS = "/icons/feedback";

const feedbackTypes = [
  "Feature Request",
  "Bug Report",
  "General Feedback",
  "Improvement Suggestion",
  "Other",
];

export interface FeedbackData {
  feedbackType: string;
  name: string;
  email: string;
  description: string;
}

interface FeedbackFormProps {
  onSubmit?: (data: FeedbackData) => Promise<void>;
}

const initialForm: FeedbackData = {
  feedbackType: "Feature Request",
  name: "",
  email: "",
  description: "",
};

const inputClassName = `
  w-full rounded-[14px]
  border border-[#2a2a45]
  bg-[#1e1e32]
  px-[13px] py-[11px]
  text-sm leading-5 text-white
  outline-none
  placeholder:text-[#a7a5b2]
  transition-colors
  focus:border-[#a855f7]
`;

const labelClassName =
  "text-xs font-semibold leading-4 text-white";

export default function FeedbackForm({
  onSubmit,
}: FeedbackFormProps) {
  const [form, setForm] =
    useState<FeedbackData>(initialForm);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const updateField = (
    field: keyof FeedbackData,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSuccess(false);
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");
    setSuccess(false);

    const payload = {
      feedbackType: form.feedbackType,
      name: form.name.trim(),
      email: form.email.trim(),
      description: form.description.trim(),
    };

    if (
      !payload.feedbackType ||
      !payload.name ||
      !payload.email ||
      !payload.description
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!onSubmit) {
      setError(
        "Feedback submission is not connected yet."
      );
      return;
    }

    try {
      setIsSubmitting(true);

      await onSubmit(payload);

      setSuccess(true);
      setForm(initialForm);
    } catch {
      setError(
        "Unable to submit feedback. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-3"
    >
      {/* Heading */}

      <h2 className="text-lg font-bold leading-7 text-white">
        Leave Feedback
      </h2>

      {/* Description */}

      <p className="text-xs leading-4 text-[#a7a5b2]">
        Share your thoughts, suggestions or
        <br />
        report a problem to help us make
        <br />
        GetMfoni better.
      </p>

      {/* Feedback Type */}

      <div className="flex w-full flex-col gap-[6px]">
        <label
          htmlFor="feedback-type"
          className={labelClassName}
        >
          Feedback Type{" "}
          <span className="text-[#e43dad]">*</span>
        </label>

        <div className="relative w-full">
          <select
            id="feedback-type"
            name="feedbackType"
            required
            value={form.feedbackType}
            onChange={(event) =>
              updateField(
                "feedbackType",
                event.target.value
              )
            }
            className={`
              ${inputClassName}
              cursor-pointer appearance-none pr-10
            `}
          >
            {feedbackTypes.map((type) => (
              <option
                key={type}
                value={type}
                className="bg-[#1e1e32] text-white"
              >
                {type}
              </option>
            ))}
          </select>

          <div
            className="
              pointer-events-none absolute
              right-[13px] top-1/2
              -translate-y-1/2
            "
          >
            <img
              src={`${ICONS}/chevron-down.svg`}
              alt=""
            />
          </div>
        </div>
      </div>

      {/* Your Name */}

      <div className="flex w-full flex-col gap-[6px]">
        <label
          htmlFor="feedback-name"
          className={labelClassName}
        >
          Your Name{" "}
          <span className="text-[#e43dad]">*</span>
        </label>

        <input
          id="feedback-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="John Doe"
          required
          maxLength={100}
          value={form.name}
          onChange={(event) =>
            updateField("name", event.target.value)
          }
          className={inputClassName}
        />
      </div>

      {/* Email Address */}

      <div className="flex w-full flex-col gap-[6px]">
        <label
          htmlFor="feedback-email"
          className={labelClassName}
        >
          Email Address{" "}
          <span className="text-[#e43dad]">*</span>
        </label>

        <input
          id="feedback-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="johndoe@gmail.com"
          required
          maxLength={254}
          value={form.email}
          onChange={(event) =>
            updateField("email", event.target.value)
          }
          className={inputClassName}
        />
      </div>

      {/* Description */}

      <div className="flex w-full flex-col gap-[6px]">
        <label
          htmlFor="feedback-description"
          className={labelClassName}
        >
          Description{" "}
          <span className="text-[#e43dad]">*</span>
        </label>

        <textarea
          id="feedback-description"
          name="description"
          placeholder="Tell us your feedback or suggestion..."
          required
          maxLength={2000}
          value={form.description}
          onChange={(event) =>
            updateField(
              "description",
              event.target.value
            )
          }
          className={`
            ${inputClassName}
            min-h-[72px] resize-y
          `}
        />
      </div>

      {/* Error Message */}

      {error && (
        <p
          role="alert"
          className="text-xs leading-4 text-red-400"
        >
          {error}
        </p>
      )}

      {/* Success Message */}

      {success && (
        <p
          role="status"
          className="text-xs leading-4 text-green-400"
        >
          Thank you! Your feedback has been submitted
          successfully.
        </p>
      )}

      {/* Submit Button */}

      <button
        type="submit"
        disabled={isSubmitting}
        className="
          flex w-full items-center justify-center
          gap-2 rounded-[50px]
          bg-[linear-gradient(90deg,#a855f7,#ec4899)]
          px-4 py-3 text-sm font-semibold
          leading-5 text-white
          transition-opacity hover:opacity-90
          disabled:cursor-not-allowed
          disabled:opacity-60
        "
      >
        {isSubmitting ? (
          <span
            className="
              size-3.5 animate-spin rounded-full
              border-2 border-white/30
              border-t-white
            "
          />
        ) : (
          <img
            src={`${ICONS}/submit.svg`}
            alt=""
          />
        )}

        {isSubmitting
          ? "Submitting..."
          : "Submit Feedback"}
      </button>
    </form>
  );
}
