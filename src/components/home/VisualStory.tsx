
import Image from "next/image";
import Container from "@/components/ui/Container";

const storyFeatures = [
  "Cinematic, dynamic and stylised looks",
  "Styles designed for music releases",
  "Quickly preview and find the right fit",
];

export default function VisualStory() {
  return (
    <section
      aria-labelledby="visual-story-heading"
      className="w-full py-10 sm:py-12 xl:py-16"
    >
      <Container>
        <div
          className="
            grid grid-cols-1 items-center gap-8
            lg:grid-cols-[169fr_135fr]
            lg:gap-10 xl:gap-16
          "
        >
          {/* Left content */}
          <div className="flex min-w-0 flex-col xl:pb-8">

            {/* Heading */}
            <h2
              id="visual-story-heading"
              className="
                text-[24px] font-bold leading-[1.25]
                text-white sm:text-[28px]
                xl:text-[30px] xl:leading-[37.5px]
              "
            >
              Turn every track into a visual story
            </h2>

            {/* Description */}
            <p
              className="
                mt-4 text-[14px] font-normal
                leading-[26px] text-[#a7a5b2]
                sm:text-[16px]
              "
            >
              Choose from a range of professional visual styles
              that match your sound, mood and artistic direction.
            </p>

            {/* Feature list */}
            <ul className="mt-6 flex flex-col gap-3">

              {storyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3"
                >
                  {/* Gradient checkmark */}
                  <span
                    className="
                      flex size-5 shrink-0 items-center
                      justify-center rounded-full
                      bg-[linear-gradient(135deg,#783bdb_0%,#e43dad_100%)]
                    "
                  >
                    <Image
                      src="/icons/story/check.svg"
                      alt=""
                      width={10}
                      height={10}
                    />
                  </span>

                  {/* Feature text */}
                  <span className="text-[14px] font-normal leading-5 text-white">
                    {feature}
                  </span>
                </li>
              ))}

            </ul>
          </div>

          {/* Right video preview */}
          <div
            className="
              relative aspect-video w-full
              overflow-hidden rounded-[16px]
            "
          >
            {/* Original artist artwork */}
            <Image
              src="/images/story/artist.png"
              alt="Music artist wearing headphones under purple and blue cinematic lighting"
              fill
              sizes="(max-width: 1023px) 100vw, 540px"
              className="object-cover object-center"
            />

            {/* Decorative video controls */}
            <div
              aria-hidden="true"
              className="
                absolute bottom-3 left-3
                flex items-center gap-2
                rounded-[14px] bg-black/70
                px-3 py-[6px]
              "
            >
              {/* Play icon */}
              <div className="flex size-[14px] items-center justify-center">
                <Image
                  src="/icons/story/play.svg"
                  alt=""
                  width={14}
                  height={14}
                />
              </div>

              {/* Video duration */}
              <span className="whitespace-nowrap text-[12px] font-normal leading-4 text-[#a7a5b2]">
                0:00 / 0:34
              </span>

              {/* Fullscreen icon */}
              <div className="ml-2 flex size-3 items-center justify-center">
                <Image
                  src="/icons/story/fullscreen.svg"
                  alt=""
                  width={12}
                  height={12}
                />
              </div>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
