
import Image from "next/image";
import Container from "@/components/ui/Container";

export default function CTASection() {
  return (
    <section
      id="start-creating"
      aria-labelledby="cta-heading"
      className="w-full pb-10 sm:pb-12 xl:pb-16"
    >
      <Container>
        <div
          className="
            relative isolate flex min-h-[220px]
            w-full items-center justify-center
            overflow-hidden rounded-[16px]
          "
        >
          {/* Original Figma background image */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-0 -z-20 overflow-hidden
              opacity-50
            "
          >
            <Image
              src="/images/cta/cta-background.png"
              alt=""
              fill
              sizes="(max-width: 1440px) 100vw, 1280px"
              className="object-cover object-center"
            />
          </div>

          {/* Original Figma gradient overlay */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-0 -z-10
              bg-[linear-gradient(90deg,rgba(10,5,25,0.9)_40%,rgba(10,5,25,0.4)_100%)]
            "
          />

          {/* CTA content */}
          <div
            className="
              relative flex w-full min-w-0
              flex-col items-center gap-3
              px-5 py-10 text-center
              sm:px-8
              xl:px-10 xl:py-12
            "
          >
            {/* Heading */}
            <h2
              id="cta-heading"
              className="
                text-[26px] font-bold
                leading-[1.2] text-white
                sm:text-[30px]
                lg:text-[36px] lg:leading-10
              "
            >
              Create More. Release Faster.
            </h2>

            {/* Description */}
            <div className="w-full pb-4">
              <p
                className="
                  mx-auto max-w-[700px]
                  text-[14px] font-normal
                  leading-6 text-[#a7a5b2]
                  sm:text-[16px]
                "
              >
                Turn your music into powerful visuals
                and give every release a strong
                visual presence.
              </p>
            </div>

            {/* Start creating button */}
            <button
              type="button"
              disabled
              className="
                inline-flex min-h-12
                shrink-0 items-center
                justify-center gap-1
                whitespace-nowrap
                rounded-[50px]
                bg-[linear-gradient(90deg,#783bdb_0%,#e43dad_100%)]
                px-8 py-3
                text-[16px] font-semibold
                leading-6 text-white
              "
            >
              Start Creating

              <span
                aria-hidden="true"
                className="font-serif font-bold"
              >
                →
              </span>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
