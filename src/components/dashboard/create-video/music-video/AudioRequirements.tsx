
import {
  ICON_PATH,
  audioRequirements,
} from "./music-video.data";

export default function AudioRequirements() {
  return (
    <div
      className="
        grid w-full grid-cols-1
        overflow-hidden rounded-[12px]
        border border-[#2a2a45]
        sm:grid-cols-3
      "
    >
      {audioRequirements.map((item, index) => (
        <div
          key={item.title}
          className={`
            flex min-w-0 items-center
            gap-3 px-4 py-3
            ${
              index !== audioRequirements.length - 1
                ? `
                  border-b border-[#2a2a45]
                  sm:border-b-0 sm:border-r
                `
                : ""
            }
          `}
        >
          <img
            src={`${ICON_PATH}/${item.icon}`}
            alt=""
            className="block shrink-0"
          />

          <div className="flex min-w-0 flex-col">
            <h4 className="text-[12px] font-semibold leading-4 text-white">
              {item.title}
            </h4>

            <p className="text-[12px] leading-4 text-[#a7a5b2]">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
