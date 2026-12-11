
import Image from "next/image";
import Container from "@/components/ui/Container";

const workspaceFeatures = [
  "All your projects in one hub",
  "Access curated clips and styles",
  "Keep your releases organised",
];

export default function ReleaseWorkspace() {
  return (
    <section
      aria-labelledby="workspace-heading"
      className="w-full bg-[#171720] py-10 sm:py-12 xl:py-16"
    >
      <Container>
        <div
          className="
            grid grid-cols-1 items-center gap-8
            lg:grid-cols-[35fr_41fr]
            lg:gap-10 xl:gap-16
          "
        >
          {/* Left artwork */}
          <div
            className="
              relative aspect-[4/3] w-full
              overflow-hidden rounded-[16px]
            "
          >
            <Image
              src="/images/workspace/artist.png"
              alt="Music artist illuminated by purple neon lights"
              fill
              sizes="(max-width: 1023px) 100vw, 560px"
              className="object-cover"
            />
          </div>

          {/* Right content */}
          <div className="flex min-w-0 flex-col">

            {/* Heading */}
            <h2
              id="workspace-heading"
              className="
                text-[24px] font-bold leading-[1.25]
                text-white sm:text-[28px]
                xl:text-[30px] xl:leading-[37.5px]
              "
            >
              Build your release visuals in one place
            </h2>

            {/* Description */}
            <p
              className="
                mt-4 text-[14px] font-normal
                leading-[26px] text-[#a7a5b2]
                sm:text-[16px]
              "
            >
              Manage your music, clips and projects in a single,
              music-friendly workspace. Go from idea to final
              visual without switching tools.
            </p>

            {/* Workspace features */}
            <ul className="mt-6 flex flex-col gap-3">

              {workspaceFeatures.map((feature) => (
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
                      src="/icons/workspace/check.svg"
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
