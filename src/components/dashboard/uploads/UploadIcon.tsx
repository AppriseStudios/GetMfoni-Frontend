
import Image from "next/image";

interface UploadIconProps {
  name: string;
  size?: number;
  className?: string;
}

export default function UploadIcon({
  name,
  size = 18,
  className = "",
}: UploadIconProps) {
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
      <Image
        src={`/icons/uploads/${name}`}
        alt=""
        width={size}
        height={size}
        unoptimized
        className="object-contain"
      />
    </span>
  );
}
