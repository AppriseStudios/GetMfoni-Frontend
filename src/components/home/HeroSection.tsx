
import Image from "next/image";
import Link from "next/link";

const benefits = [
  {
    title: "Fast creation",
    icon: "/icons/hero/fast.svg",
  },
  {
    title: "Pro visual styles",
    icon: "/icons/hero/styles.svg",
  },
  {
    title: "Built for artists",
    icon: "/icons/hero/artists.svg",
  },
];

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden pb-12 pt-10 sm:pb-16 sm:pt-12 xl:pb-20 xl:pt-16">

      {/* Purple background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[115px] -top-[77px] -z-10 size-[384px] rounded-full bg-[radial-gradient(circle,rgba(120,59,219,0.25),transparent_70%)] blur-[60px]"
      />

      {/* Pink background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[77px] -top-[77px] -z-10 size-[384px] rounded-full bg-[radial-gradient(circle,rgba(228,61,173,0.20),transparent_70%)] blur-[60px]"
      />

      {/* Main container */}
      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[9fr_10.25fr] lg:gap-8 lg:px-10 xl:gap-12">

        {/* Left content */}
        <div className="flex w-full max-w-[576px] flex-col items-start gap-5">

          {/* Heading */}
          <h1 className="text-[36px] font-bold leading-[1.25] text-white sm:text-[44px] xl:text-[54px]">

            Your Music Deserves{" "}

            <br className="hidden xl:block" />

            a{" "}

            <span className="bg-linear-to-r from-[#783bdb] to-[#e43dad] bg-clip-text text-transparent">
              Visual Identity.
            </span>

          </h1>

          {/* Description */}
          <p className="text-[16px] font-normal leading-[1.625] text-[#a7a5b2] xl:text-[18px]">
            Create music videos, lyric videos, Spotify Canvas,
            Apple Music motion and artwork videos — all in one
            place, built for independent artists and labels.
          </p>

          {/* CTA buttons */}
          <div className="flex w-full flex-col items-stretch gap-4 pt-3 sm:flex-row sm:items-center">

            <Link
              href="/signup"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#783bdb] to-[#e43dad] px-6 py-3 text-[16px] font-semibold leading-6 text-white transition-opacity hover:opacity-90"
            >
              Start Creating

              <span className="relative flex h-6 w-4 shrink-0 items-center justify-center">
                <Image
                  src="/icons/hero/arrow.svg"
                  alt=""
                  width={10}
                  height={4}
                />
              </span>

            </Link>

            <Link
              href="#features"
              className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#30303d] px-6 py-3 text-[16px] font-semibold leading-6 text-white transition-colors hover:bg-white/5"
            >
              Explore Features
            </Link>

          </div>

          {/* Benefits */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-5">

            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="flex items-center gap-2"
              >
                <span className="flex size-[15px] shrink-0 items-center justify-center">
                  <Image
                    src={benefit.icon}
                    alt=""
                    width={15}
                    height={15}
                    className="object-contain"
                  />
                </span>

                <span className="whitespace-nowrap text-[14px] font-normal leading-5 text-[#a7a5b2]">
                  {benefit.title}
                </span>
              </div>
            ))}

          </div>

        </div>

        {/* Right artwork composition */}
        <div className="relative mx-auto aspect-[656/480] w-full max-w-[656px]">

          {/* Main artist artwork */}
          <div className="absolute left-[9.15%] top-[4.17%] z-10 aspect-[3/4] w-[45.73%] -rotate-3 overflow-hidden rounded-[16px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">

            <Image
              src="/images/hero/artist.png"
              alt="Music artist illuminated by purple and pink lights"
              fill
              priority
              sizes="(max-width: 768px) 45vw, 300px"
              className="object-cover"
            />

          </div>

          {/* City artwork */}
          <div className="absolute right-[6.1%] top-0 aspect-[220/292] w-[33.54%] rotate-[4deg] overflow-hidden rounded-[16px] border-2 border-white/10">

            <Image
              src="/images/hero/city.png"
              alt="Cinematic neon city at night"
              fill
              priority
              sizes="(max-width: 768px) 34vw, 220px"
              className="object-cover"
            />

          </div>

          {/* Music player artwork */}
          <div className="absolute bottom-[4.17%] right-[3.05%] z-20 aspect-[160/281.33] w-[24.39%] overflow-hidden rounded-[12px] border-2 border-white/10 bg-[#1d1d29] sm:rounded-[16px]">

            <Image
              src="/images/hero/midnight-drive.png"
              alt="Midnight Drive music artwork featuring a car on a neon-lit street"
              fill
              priority
              sizes="(max-width: 768px) 25vw, 160px"
              className="object-cover"
            />

            {/* Music player overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-black/60 p-1.5 sm:p-[10px]"
            >

              <p className="truncate text-[8px] font-semibold leading-4 text-white sm:text-[12px]">
                Midnight Drive
              </p>

              {/* Progress bar */}
              <div className="h-1 w-full overflow-hidden rounded-full bg-[#30303d]">
                <div className="h-full w-[35%] rounded-full bg-linear-to-r from-[#783bdb] to-[#e43dad]" />
              </div>

              {/* Decorative player controls */}
              <div className="flex items-center justify-center gap-2 pt-1 sm:gap-4">

                <Image
                  src="/icons/hero/previous.svg"
                  alt=""
                  width={12}
                  height={12}
                />

                <div className="flex size-5 items-center justify-center rounded-full bg-[linear-gradient(135deg,#783bdb,#e43dad)] sm:size-6">
                  <Image
                    src="/icons/hero/play.svg"
                    alt=""
                    width={8}
                    height={8}
                  />
                </div>

                <Image
                  src="/icons/hero/next.svg"
                  alt=""
                  width={12}
                  height={12}
                />

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
