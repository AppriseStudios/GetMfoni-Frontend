
import Image from "next/image";
import Container from "@/components/ui/Container";

const audiences = [
  {
    title: "Independent artists",
    icon: "/icons/trusted/artists.svg",
  },
  {
    title: "Labels & collectives",
    icon: "/icons/trusted/labels.svg",
  },
  {
    title: "Managers & creators",
    icon: "/icons/trusted/managers.svg",
  },
  {
    title: "All music genres",
    icon: "/icons/trusted/music.svg",
  },
];

export default function TrustedBy() {
  return (
    <section className="w-full border-y border-[#30303d] bg-[#171720] py-6">
      <Container>
        <div className="flex flex-col items-center gap-5">

          {/* Section description */}
          <p className="text-center text-[12px] font-normal leading-4 text-[#a7a5b2]">
            A visual creation platform for today&apos;s music ecosystem
          </p>

          {/* Target audiences */}
          <div className="grid w-full grid-cols-1 justify-items-center gap-x-6 gap-y-4 min-[380px]:grid-cols-2 lg:flex lg:items-center lg:justify-center lg:gap-12">

            {audiences.map((audience) => (
              <div
                key={audience.title}
                className="flex shrink-0 items-center gap-2"
              >
                {/* Icon */}
                <div className="flex size-4 shrink-0 items-center justify-center">
                  <Image
                    src={audience.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="object-contain"
                  />
                </div>

                {/* Label */}
                <span className="whitespace-nowrap text-[13px] font-normal leading-5 text-[#a7a5b2] sm:text-[14px]">
                  {audience.title}
                </span>
              </div>
            ))}

          </div>

        </div>
      </Container>
    </section>
  );
}
