
import Image from "next/image";
import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div
      className="
        relative flex w-full flex-wrap
        items-center justify-center gap-2
        border-b border-[#30303d]
        bg-[linear-gradient(to_right,#1a0d38,#2a1550_50%,#1a0d38)]
        px-4 pt-[10px] pb-[10px]
        text-center text-[12px] leading-[16px]
        sm:flex-nowrap
      "
    >
      <Image
        src="/icons/announcement.svg"
        alt=""
        width={13}
        height={13}
        className="shrink-0"
      />

      <p className="font-medium text-[#a7a5b2]">
        Bring your next release to life with stunning visuals.
      </p>

      <Link
        href="/signup"
        className="
          whitespace-nowrap font-semibold
          text-[#e43dad] transition-colors
          hover:text-[#f472b6]
        "
      >
        Get started today.
      </Link>
    </div>
  );
}
