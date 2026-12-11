import Image from "next/image";

const waveform = [8, 14, 10, 18, 12, 22, 16, 10, 20, 14, 8, 16, 12, 18, 10];
const videoFeatures = [
  { title: "Music Videos", icon: "music-video.svg", size: 19 },
  { title: "Lyric Videos", icon: "lyric-video.svg", size: 20 },
  { title: "Spotify Canvas", icon: "spotify-canvas.svg", size: 22 },
  { title: "Album Motion", icon: "album-motion.svg", size: 19 },
];

export default function AuthPromoPanel({
  variant = "signin",
}: {
  variant?: "signin" | "signup";
}) {
  const isSignup = variant === "signup";

  return (
    <aside
      className={`relative isolate hidden min-w-0 flex-1 flex-col justify-end overflow-hidden bg-[linear-gradient(135deg,#1a0a2e_0%,#2d1050_40%,#3b0a6b_70%,#1a0a2e_100%)] lg:flex ${isSignup ? "sticky top-0 h-dvh" : ""}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 opacity-80">
        <Image
          src="/images/auth/login-background.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) calc(100vw - 580px), calc(100vw - 480px)"
          className="object-cover object-center"
        />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 -z-10 size-[384px] rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.3)_0%,transparent_70%)] blur-[60px]" />

      <div aria-hidden="true" className="absolute left-12 top-16 flex size-14 items-center justify-center rounded-full border border-white/20 bg-white/[0.12] backdrop-blur-[8px] xl:left-24">
        <Image src="/icons/auth/play.svg" alt="" width={22} height={22} />
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${isSignup ? "bottom-[300px]" : "bottom-[240px]"} left-[60px] hidden items-center rounded-full border border-[#a855f7]/30 bg-[rgba(20,10,40,0.7)] px-5 py-3 backdrop-blur-[10px] xl:flex`}
      >
        <div className="flex items-end gap-[2px]">
          {waveform.map((height, index) => (
            <span
              key={index}
              className="w-[3px] rounded-[2px]"
              style={{ height, backgroundColor: index < 7 ? "#783bdb" : "#30303d" }}
            />
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${isSignup ? "bottom-[250px]" : "bottom-[170px]"} right-10 hidden w-[340px] items-center gap-2 rounded-full border border-white/10 bg-[rgba(20,10,40,0.75)] px-3 py-2 backdrop-blur-[10px] xl:flex`}
      >
        <div className="flex size-6 shrink-0 items-center justify-center rounded-[6px] bg-[#783bdb]">
          <Image src="/icons/auth/timeline-play.svg" alt="" width={10} height={10} />
        </div>
        <div className="flex min-w-0 flex-1 gap-1">
          {Array.from({ length: 7 }).map((_, index) => (
            <span
              key={index}
              className={`h-8 min-w-0 flex-1 rounded-[6px] border ${index === 3 ? "border-[#a855f7] bg-[#a855f7]/60" : "border-transparent bg-[rgba(80,40,120,0.5)]"}`}
            />
          ))}
        </div>
        <span className="absolute left-[calc(50%+1px)] top-1/2 h-9 w-[2px] -translate-x-1/2 -translate-y-1/2 rounded-[6px] bg-white" />
      </div>

      <div className="relative flex w-full flex-col gap-4 bg-[linear-gradient(to_top,rgba(18,8,35,0.95)_0%,rgba(18,8,35,0.6)_60%,rgba(18,8,35,0)_100%)] p-6 xl:p-10">
        <div className="h-1 w-8 rounded-[6px] bg-[#c026d3]" />
        <h2 className="text-[32px] font-bold leading-[1.25] text-white xl:text-[48px] xl:leading-[60px]">
          Turn Your Music
          <br />
          into <span className="text-[#c084fc]">Visual Stories</span>
        </h2>

        <div className="flex w-full items-center border-t border-[#30303d] pt-8">
          {videoFeatures.map((feature, index) => (
            <div key={feature.title} className="relative flex min-w-0 flex-1 flex-col items-center gap-2 px-1">
              {index > 0 && <span aria-hidden="true" className="absolute left-0 top-1/2 h-12 w-px -translate-y-1/2 bg-[#30303d]" />}
              <div className={`flex size-12 shrink-0 items-center justify-center rounded-[14px] border ${index === 0 ? "border-[#783bdb]" : "border-[#30303d]"}`}>
                <Image src={`/icons/auth/${feature.icon}`} alt="" width={feature.size} height={feature.size} />
              </div>
              <span className={`text-center text-[11px] font-medium leading-4 xl:text-[12px] ${index === 0 ? "text-white" : "text-[#a7a5b2]"}`}>
                {feature.title}
              </span>
            </div>
          ))}
        </div>

        <div aria-hidden="true" className="flex items-center gap-2 pt-1">
          {[0, 1, 2].map((index) => (
            <span key={index} className={`size-3 rounded-full ${index === 0 ? "bg-[#783bdb]" : "bg-[#30303d]"}`} />
          ))}
        </div>
      </div>
    </aside>
  );
}
