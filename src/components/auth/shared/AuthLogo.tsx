
import Link from "next/link";

const logoBars = [
  { height: 12, color: "#783bdb" },
  { height: 18, color: "#783bdb" },
  { height: 24, color: "#e43dad" },
  { height: 18, color: "#783bdb" },
  { height: 12, color: "#783bdb" },
];

export default function AuthLogo() {
  return (
    <Link
      href="/"
      aria-label="GetMfoni homepage"
      className="inline-flex w-fit items-center gap-3"
    >
      {/* Waveform logo */}
      <span
        aria-hidden="true"
        className="flex shrink-0 items-end gap-[2px]"
      >
        {logoBars.map((bar, index) => (
          <span
            key={index}
            className="w-1 shrink-0 rounded-[2px]"
            style={{
              height: `${bar.height}px`,
              backgroundColor: bar.color,
            }}
          />
        ))}
      </span>

      {/* Brand name */}
      <span className="flex flex-col items-start">
        <span
          className="
            text-[20px] font-bold
            leading-[25px] text-white
          "
        >
          GetMfoni
        </span>

        <span
          className="
            text-[12px] font-normal
            leading-[15px] text-[#a7a5b2]
          "
        >
          by Apprise Studios
        </span>
      </span>
    </Link>
  );
}
