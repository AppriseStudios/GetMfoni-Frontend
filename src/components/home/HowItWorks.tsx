
import Image from "next/image";
import Container from "@/components/ui/Container";

const steps = [
  {
    id: 1,
    title: "Upload your track",
    description:
      "Add your audio and let us analyse the beat and structure.",
    icon: "/icons/how-it-works/music.svg",
    iconSize: 23,
    descriptionWidth: "max-w-[283px]",
  },
  {
    id: 2,
    title: "Choose a visual style",
    description:
      "Pick a style that fits your sound and vision.",
    icon: "/icons/how-it-works/palette.svg",
    iconSize: 25,
    descriptionWidth: "max-w-[283px]",
  },
  {
    id: 3,
    title: "Add footage and edit",
    description:
      "Use curated clips or your own, then customise and refine.",
    icon: "/icons/how-it-works/film.svg",
    iconSize: 23,
    descriptionWidth: "max-w-[236px]",
  },
  {
    id: 4,
    title: "Export and share",
    description:
      "Render your final video and release it everywhere.",
    icon: "/icons/how-it-works/send.svg",
    iconSize: 28,
    descriptionWidth: "max-w-[246px]",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="
        w-full scroll-mt-8 bg-[#171720]
        py-12 sm:py-16 xl:py-20
      "
    >
      <Container>

        {/* Section heading */}
        <div className="flex flex-col items-center gap-2 text-center">

          <h2
            id="how-it-works-heading"
            className="
              text-[24px] font-bold leading-[1.2]
              text-white sm:text-[28px]
              xl:text-[30px] xl:leading-9
            "
          >
            How It Works
          </h2>

          <p className="text-[14px] font-normal leading-6 text-[#a7a5b2] sm:text-[16px]">
            Create a professional music visual in four simple steps.
          </p>

        </div>

        {/* Steps grid */}
        <ol
          className="
            mt-10 grid grid-cols-1 items-start
            gap-x-8 gap-y-10
            sm:grid-cols-2
            lg:grid-cols-4
            xl:mt-14
          "
        >
          {steps.map((step) => (
            <li
              key={step.id}
              className="
                flex min-w-0 flex-col
                items-center gap-4 text-center
              "
            >
              {/* Step icon and number */}
              <div className="relative size-16 shrink-0">

                {/* Gradient circle */}
                <div
                  className="
                    flex size-full items-center
                    justify-center rounded-full
                    bg-[linear-gradient(135deg,#783bdb_0%,#e43dad_100%)]
                  "
                >
                  <div className="flex size-7 items-center justify-center">
                    <Image
                      src={step.icon}
                      alt=""
                      width={step.iconSize}
                      height={step.iconSize}
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Number badge */}
                <span
                  aria-hidden="true"
                  className="
                    absolute -bottom-1 -right-1
                    flex size-6 items-center
                    justify-center rounded-full
                    border-2 border-[#783bdb]
                    bg-[#1d1d29]
                    text-[12px] font-bold
                    leading-4 text-white
                  "
                >
                  {step.id}
                </span>

              </div>

              {/* Step title */}
              <h3 className="text-[16px] font-semibold leading-6 text-white">
                {step.title}
              </h3>

              {/* Step description */}
              <p
                className={`
                  ${step.descriptionWidth}
                  text-[14px] font-normal
                  leading-[22.75px] text-[#a7a5b2]
                `}
              >
                {step.description}
              </p>

            </li>
          ))}
        </ol>

      </Container>
    </section>
  );
}
