
import Image from "next/image";
import Container from "@/components/ui/Container";

const lyricFeatures = [
  "Dynamic, on-beat lyric animations",
  "Multiple text styles and layouts",
  "A great way to promote and share your music",
];

export default function LyricVideo() {
  return (
    <section
      aria-labelledby="lyric-video-heading"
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
          <div className="flex min-w-0 flex-col">

            {/* Section heading */}
            <h2
              id="lyric-video-heading"
              className="
                text-[24px] font-bold leading-[1.25]
                text-white sm:text-[28px]
                xl:text-[30px] xl:leading-[37.5px]
              "
            >
              Give fans lyrics they can follow
            </h2>

            {/* Section description */}
            <p
              className="
                mt-4 text-[14px] font-normal
                leading-[26px] text-[#a7a5b2]
                sm:text-[16px]
              "
            >
              Create stylish lyric videos that keep your
              audience engaged and bring your words to life.
            </p>

            {/* Lyric video features */}
            <ul className="mt-6 flex flex-col gap-3">

              {lyricFeatures.map((feature) => (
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
                      src="/icons/lyrics/check.svg"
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

          {/* Right lyric video preview */}
          <div
            className="
              relative aspect-video w-full
              overflow-hidden rounded-[16px]
            "
          >
            {/* Original Figma background artwork */}
            <Image
              src="/images/lyrics/lyric-preview.png"
              alt="Purple neon lyrics reflected on a dark floor"
              fill
              sizes="(max-width: 1023px) 100vw, 540px"
              className="object-cover object-center"
            />

            {/* Centered lyric text overlay */}
            <div
              className="
                pointer-events-none absolute inset-0
                flex items-center justify-center px-4
              "
            >
              <p
                className="
                  whitespace-nowrap text-center
                  text-[20px] font-bold italic
                  leading-9 text-white
                  sm:text-[30px]
                  [text-shadow:0px_0px_20px_rgba(228,61,173,0.8)]
                "
              >
                Still on{" "}

                <span className="text-[#e43dad]">
                  my mind
                </span>
              </p>
            </div>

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
              <span className="flex size-[14px] items-center justify-center">
                <Image
                  src="/icons/lyrics/play.svg"
                  alt=""
                  width={14}
                  height={14}
                />
              </span>

              {/* Video duration */}
              <span className="whitespace-nowrap text-[12px] font-normal leading-4 text-[#a7a5b2]">
                0:00 / 0:34
              </span>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
