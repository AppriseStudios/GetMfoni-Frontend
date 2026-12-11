
interface MusicIconProps {
  name: string;
  size?: number;
  className?: string;
}

export default function MusicIcon({
  name,
  size = 16,
  className = "",
}: MusicIconProps) {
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
        src={`/icons/music/${name}`}
        alt=""
        className="block max-h-full max-w-full object-contain"
      />
    </span>
  );
}
