
import Image from "next/image";
import Container from "@/components/ui/Container";

const artworkFeatures = [
  "Animate your existing artwork",
  "Add motion, depth and atmosphere",
  "Optimised for streaming platforms",
];

export default function ArtworkMotion() {
  return (
    <section
      aria-labelledby="artwork-motion-heading"
      className="w-full bg-[#171720] py-10 sm:py-12 xl:py-16"
    >
      <Container>
        <div
          className="
            grid grid-cols-1 items-center gap-8
            lg:grid-cols-[30fr_46fr]
            lg:gap-10 xl:gap-16
          "
        >
          {/* Left artwork image */}
          <div
            className="
              relative mx-auto aspect-[3/4]
              w-full max-w-[480px]
              overflow-hidden rounded-[16px]
              lg:mx-0
            "
          >
            <Image
              src="/images/artwork/motion-artwork.png"
              alt="Animated album artwork displayed on a smartphone surrounded by purple neon lights"
              fill
              sizes="(max-width: 639px) 100vw, 480px"
              className="object-cover object-center"
            />
          </div>

          {/* Right content */}
          <div className="flex min-w-0 flex-col">

            {/* Heading */}
            <h2
              id="artwork-motion-heading"
              className="
                text-[24px] font-bold leading-[1.25]
                text-white sm:text-[28px]
                xl:text-[30px] xl:leading-[37.5px]
              "
            >
              Make your artwork move
            </h2>

            {/* Description */}
            <p
              className="
                mt-4 text-[14px] font-normal
                leading-[26px] text-[#a7a5b2]
                sm:text-[16px]
              "
            >
              Transform static cover art into eye-catching
              motion visuals that add life to your release
              across platforms.
            </p>

            {/* Artwork features */}
            <ul className="mt-6 flex flex-col gap-3">

              {artworkFeatures.map((feature) => (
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
                      src="/icons/artwork/check.svg"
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
        </div>
      </Container>
    </section>
  );
}
