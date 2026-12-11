
import {
  ICON_PATH,
  musicVideoTips,
} from "./music-video.data";

export default function MusicVideoTips() {
  return (
    <aside
      className="
        flex w-full flex-col gap-5
        rounded-[16px] border
        border-[#3a2060] p-5
        bg-[linear-gradient(160deg,#2a1550,#1e1035)]
        xl:w-[240px] xl:shrink-0
      "
    >
      {/* Tips Heading */}

      <div className="flex items-center gap-2">
        <img
          src={`${ICON_PATH}/tips.svg`}
          alt=""
          className="block shrink-0"
        />

        <h3 className="text-base font-bold leading-6 text-white">
          Music Video Tips
        </h3>
      </div>

      {/* Tips List */}

      <div className="flex flex-col gap-5">
        {musicVideoTips.map((tip) => (
          <div
            key={tip.title}
            className="flex items-start gap-3"
          >
            <div
              className="
                flex size-9 shrink-0
                items-center justify-center
                rounded-[14px] bg-[#1e1e32]
              "
            >
              <img
                src={`${ICON_PATH}/${tip.icon}`}
                alt=""
              />
            </div>

            <div className="flex min-w-0 flex-col gap-[2px]">
              <h4 className="text-sm font-semibold leading-5 text-white">
                {tip.title}
              </h4>

              <p className="text-xs leading-[19.5px] text-[#a7a5b2]">
                {tip.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
