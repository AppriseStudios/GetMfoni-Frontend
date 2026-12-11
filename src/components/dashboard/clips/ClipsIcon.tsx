
interface ClipsIconProps {
  name: string;
  size?: number;
  className?: string;
}

export default function ClipsIcon({
  name,
  size = 16,
  className = "",
}: ClipsIconProps) {
  return (
    <span
      aria-hidden="true"
      className={`
        inline-flex shrink-0 items-center
        justify-center ${className}
      `}
      style={{
        width: size,
        height: size,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/icons/clips/${name}`}
        alt=""
        className="block max-h-full max-w-full"
      />
    </span>
  );
}
