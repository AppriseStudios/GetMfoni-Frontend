
import Image from "next/image";
import Container from "@/components/ui/Container";

interface VisualFormat {
  id: number;
  title: string;
  description: string;
  image: string;
  icon: string;
  iconBackground: string;
}

const visualFormats: VisualFormat[] = [
  {
    id: 1,
    title: "Spotify Canvas",
    description: "Create a looping video for your Spotify track",
    image: "/images/formats/spotify-canvas.png",
    icon: "/icons/formats/spotify.svg",
    iconBackground: "#1db954",
  },
  {
    id: 2,
    title: "Apple Music Album",
    description: "Animate your album artwork for Apple Music",
    image: "/images/formats/apple-music.png",
    icon: "/icons/formats/apple-music.svg",
    iconBackground: "#fc3c44",
  },
  {
    id: 3,
    title: "Music Video",
    description: "Create a full music video with footage and effects",
    image: "/images/formats/music-video.png",
    icon: "/icons/formats/music-video.svg",
    iconBackground: "#7c3aed",
  },
  {
    id: 4,
    title: "Lyric Video",
    description: "Turn your lyrics into a dynamic video",
    image: "/images/formats/lyric-video.png",
    icon: "/icons/formats/lyric-video.svg",
    iconBackground: "#6366f1",
  },
  {
    id: 5,
    title: "Album Artwork Video",
    description: "Add motion and FX to your artwork",
    image: "/images/formats/album-artwork.png",
    icon: "/icons/formats/album-artwork.svg",
    iconBackground: "#db2777",
  },
];

function VisualFormatCard({
  format,
}: {
  format: VisualFormat;
}) {
  return (
    <article
      className="
        group flex min-w-0 flex-col gap-3
        overflow-hidden rounded-[14px]
        border border-[#2a2a45]
        bg-[#1e1e32] pb-[10px]
        transition-colors duration-300
        hover:border-[#783bdb]/60
      "
    >
      {/* Artwork */}
      <div className="relative h-[186px] w-full overflow-hidden rounded-[13px]">

        <Image
          src={format.image}
          alt={`${format.title} artwork`}
          fill
          sizes="
            (max-width: 639px) 100vw,
            (max-width: 1023px) 50vw,
            (max-width: 1279px) 33vw,
            243px
          "
          className="
            object-cover
            transition-transform duration-500
            group-hover:scale-105
          "
        />

        {/* Format icon */}
        <div
          className="
            absolute left-0 top-0
            flex size-10 items-center
            justify-center rounded-[14px]
          "
          style={{
            backgroundColor: format.iconBackground,
          }}
        >
          <Image
            src={format.icon}
            alt=""
            width={20}
            height={20}
            className="object-contain"
          />
        </div>

      </div>

      {/* Card content */}
      <div className="flex flex-1 flex-col gap-1 px-[15px]">

        <h3 className="text-[14px] font-semibold leading-5 text-white">
          {format.title}
        </h3>

        <p className="text-[12px] font-normal leading-[19.5px] text-[#a7a5b2]">
          {format.description}
        </p>

      </div>
    </article>
  );
}

export default function VisualFormats() {
  return (
    <section
      id="features"
      aria-labelledby="visual-formats-heading"
      className="w-full scroll-mt-8 py-12 sm:py-16 xl:py-20"
    >
      <Container>
        <div className="flex flex-col gap-2">

          {/* Section heading */}
          <h2
            id="visual-formats-heading"
            className="
              text-[24px] font-bold leading-[1.2]
              text-white sm:text-[28px]
              xl:text-[30px] xl:leading-9
            "
          >
            Create the right visual for every release
          </h2>

          {/* Section description */}
          <p className="text-[14px] font-normal leading-6 text-[#a7a5b2] sm:text-[16px]">
            A complete suite of music visual formats, designed
            for how fans discover and experience music today.
          </p>

          {/* Visual format cards */}
          <div
            className="
              grid grid-cols-1 gap-4
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-5
            "
          >
            {visualFormats.map((format) => (
              <VisualFormatCard
                key={format.id}
                format={format}
              />
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}
