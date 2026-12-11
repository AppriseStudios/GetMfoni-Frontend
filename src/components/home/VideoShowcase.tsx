
import Image from "next/image";
import Container from "@/components/ui/Container";

interface VideoExample {
  id: number;
  image: string;
  title: string;
}

const videoExamples: VideoExample[] = [
  {
    id: 1,
    image: "/images/showcase/example-1.png",
    title: "Neon artist silhouette",
  },
  {
    id: 2,
    image: "/images/showcase/example-2.png",
    title: "Cinematic night drive",
  },
  {
    id: 3,
    image: "/images/showcase/example-3.png",
    title: "Purple cinematic visual",
  },
  {
    id: 4,
    image: "/images/showcase/example-4.png",
    title: "Neon tunnel visual",
  },
  {
    id: 5,
    image: "/images/showcase/example-5.png",
    title: "Cinematic city skyline",
  },
];

function VideoCard({
  video,
}: {
  video: VideoExample;
}) {
  return (
    <article
      className="
        group relative aspect-[4/3]
        min-w-0 overflow-hidden
        rounded-[30px] border border-[#30303d]
        sm:rounded-[40px] xl:rounded-[50px]
      "
    >
      {/* Video thumbnail */}
      <Image
        src={video.image}
        alt={video.title}
        fill
        sizes="
          (max-width: 639px) 100vw,
          (max-width: 1023px) 50vw,
          (max-width: 1279px) 33vw,
          243px
        "
        className="
          object-cover object-center
          transition-transform duration-500
          group-hover:scale-105
        "
      />

      {/* Dark overlay */}
      <div
        className="
          absolute inset-0
          flex items-center justify-center
          bg-black/30
          transition-colors duration-300
          group-hover:bg-black/20
        "
      >
        {/* Decorative play icon */}
        <span
          aria-hidden="true"
          className="
            flex size-10 items-center
            justify-center rounded-full
            border border-white/40
            bg-white/15
            transition-transform duration-300
            group-hover:scale-110
          "
        >
          <Image
            src="/icons/showcase/play.svg"
            alt=""
            width={14}
            height={14}
          />
        </span>
      </div>
    </article>
  );
}

export default function VideoShowcase() {
  return (
    <section
      id="examples"
      aria-labelledby="showcase-heading"
      className="w-full scroll-mt-8 py-10 sm:py-12 xl:py-16"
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
            <div className="flex flex-col gap-1">
              <h2
                id="showcase-heading"
                className="
                  text-[22px] font-bold
                  leading-8 text-white
                  sm:text-[24px]
                "
              >
                Made with GetMfoni
              </h2>

              <p className="text-[14px] font-normal leading-5 text-[#a7a5b2]">
                Real visuals created by artists for their music releases.
              </p>
            </div>

            {/* View more examples */}
            <button
              type="button"
              disabled
              className="
                inline-flex shrink-0 items-center
                justify-center gap-2
                rounded-[50px]
                border border-[#30303d]
                bg-[#1d1d29]
                px-4 py-2
                text-[14px] font-semibold
                leading-5 text-white
              "
            >
              View More Examples

              <span className="relative flex h-5 w-[14px] items-center justify-center">
                <Image
                  src="/icons/showcase/arrow.svg"
                  alt=""
                  width={9}
                  height={4}
                  className="translate-y-[2px]"
                />
              </span>
            </button>
          </div>

          {/* Video examples grid */}
          <div
            className="
              grid grid-cols-1 gap-4
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-5
            "
          >
            {videoExamples.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
              />
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}
