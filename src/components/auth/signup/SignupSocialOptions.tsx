"use client";

import Image from "next/image";

const socialProviders = [
  { name: "Google", icon: "google.svg", size: 20 },
  { name: "Apple", icon: "apple.svg", size: 20 },
  { name: "SoundCloud", icon: "soundcloud.svg", size: 22 },
];

export default function SignupSocialOptions({
  onSocialSignup,
}: { onSocialSignup: (provider: string) => void }) {
  return (
    <>
      <div className="flex items-center gap-4 py-6">
        <span className="h-px flex-1 bg-[#30303d]" />
        <span className="text-[14px] leading-5 text-[#a7a5b2]">OR</span>
        <span className="h-px flex-1 bg-[#30303d]" />
      </div>
      <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
        {socialProviders.map((provider) => (
          <button
            key={provider.name}
            type="button"
            onClick={() => onSocialSignup(provider.name)}
            className={`flex min-h-12 min-w-0 cursor-pointer items-center justify-center gap-3 rounded-[10px] border border-[#30303d] bg-[#1d1d29] px-3 py-3 text-[14px] font-medium leading-5 text-white transition-colors duration-200 hover:border-[#783bdb] hover:bg-[#252535] ${provider.name === "SoundCloud" ? "min-[480px]:col-span-2" : ""}`}
          >
            <Image src={`/icons/auth/${provider.icon}`} alt="" width={provider.size} height={provider.size} className="shrink-0" />
            <span>Continue with {provider.name}</span>
          </button>
        ))}
      </div>
    </>
  );
}
