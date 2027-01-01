
"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: "What can I create with GetMfoni?",
    answer:
      "You can create music videos, lyric videos, Spotify Canvas visuals, Apple Music motion videos and animated artwork videos — all in one platform.",
  },
  {
    id: 2,
    question: "Do I need to provide my own footage?",
    answer:
      "You can use curated clips or upload your own footage to personalise your music visuals.",
  },
  {
    id: 3,
    question: "How do I pay?",
    answer:
      "You can buy one video at a time or subscribe to a yearly plan. You pay in the secure checkout while creating your video.",
  },
  {
    id: 4,
    question: "Can I use the visuals on streaming platforms?",
    answer:
      "GetMfoni offers visual formats designed for streaming platforms, including Spotify Canvas and Apple Music motion artwork.",
  },
];

export default function FAQSection() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(1);

  const toggleFAQ = (id: number) => {
    setActiveFAQ((previous) =>
      previous === id ? null : id
    );
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="
        w-full scroll-mt-8
        py-10 sm:py-12 xl:py-16
      "
    >
      <Container>
        <div className="flex flex-col gap-8">

          {/* Section header */}
          <div
            className="
              flex flex-col items-start gap-4
              sm:flex-row sm:items-center
              sm:justify-between
            "
          >
            {/* Heading and description */}
            <div className="flex min-w-0 flex-col gap-1">
              <h2
                id="faq-heading"
                className="
                  text-[22px] font-bold
                  leading-8 text-white
                  sm:text-[24px]
                "
              >
                Frequently Asked Questions
              </h2>

              <p
                className="
                  text-[14px] font-normal
                  leading-5 text-[#a7a5b2]
                "
              >
                Quick answers to common questions about GetMfoni.
              </p>
            </div>

            {/* View All FAQs button */}
            <button
              type="button"
              disabled
              className="
                inline-flex shrink-0 items-center
                justify-center gap-2
                rounded-[50px]
                border border-[#30303d]
                bg-[#1d1d29]
                px-[16px] py-2
                text-[14px] font-semibold
                leading-5 text-white
              "
            >
              View All FAQs

              <span className="flex h-5 w-[14px] items-center justify-center">
                <Image
                  src="/icons/faq/arrow.svg"
                  alt=""
                  width={9}
                  height={4}
                  className="translate-y-[2px]"
                />
              </span>
            </button>
          </div>

          {/* FAQ accordion */}
          <div className="flex w-full flex-col gap-3">

            {faqs.map((faq) => {
              const isOpen = activeFAQ === faq.id;

              return (
                <article
                  key={faq.id}
                  className="
                    w-full overflow-hidden
                    rounded-[12px]
                    border border-[#30303d]
                    bg-[#1d1d29]
                  "
                >
                  {/* Question button */}
                  <h3>
                    <button
                      id={`faq-question-${faq.id}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${faq.id}`}
                      onClick={() => toggleFAQ(faq.id)}
                      className="
                        flex w-full cursor-pointer
                        items-center justify-between
                        gap-4 px-4 py-4
                        text-left sm:px-5
                        focus-visible:outline-2
                        focus-visible:outline-[#783bdb]
                        focus-visible:outline-offset-[-3px]
                      "
                    >
                      {/* Question */}
                      <span
                        className="
                          text-[14px] font-medium
                          leading-5 text-white
                        "
                      >
                        {faq.question}
                      </span>

                      {/* Expand and collapse icon */}
                      <span
                        className={`
                          flex size-6 shrink-0
                          items-center justify-center
                          rounded-full
                          transition-colors duration-300
                          ${
                            isOpen
                              ? "bg-[linear-gradient(135deg,#783bdb_0%,#e43dad_100%)]"
                              : "bg-[#252535]"
                          }
                        `}
                      >
                        <Image
                          src={
                            isOpen
                              ? "/icons/faq/minus.svg"
                              : "/icons/faq/plus.svg"
                          }
                          alt=""
                          width={12}
                          height={12}
                        />
                      </span>
                    </button>
                  </h3>

                  {/* Animated answer */}
                  <div
                    id={`faq-answer-${faq.id}`}
                    role="region"
                    aria-labelledby={`faq-question-${faq.id}`}
                    aria-hidden={!isOpen}
                    className={`
                      grid transition-[grid-template-rows,opacity]
                      duration-300 ease-in-out
                      motion-reduce:transition-none
                      ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }
                    `}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p
                        className="
                          px-4 pb-4
                          text-[12px] font-normal
                          leading-[19.5px]
                          text-[#a7a5b2]
                          sm:px-5
                        "
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>

                </article>
              );
            })}

          </div>
        </div>
      </Container>
    </section>
  );
}
