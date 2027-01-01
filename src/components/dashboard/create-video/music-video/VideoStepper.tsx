
import { Fragment } from "react";
import { videoSteps } from "./music-video.data";

interface VideoStepperProps {
  currentStep: number;
  steps?: typeof videoSteps;
}

export default function VideoStepper({
  currentStep,
  steps = videoSteps,
}: VideoStepperProps) {
  return (
    <nav
      aria-label="Video creation progress"
      className="
        flex w-full items-start
        justify-between lg:w-auto
      "
    >
      {steps.map((step, index) => {
        const isActive = step.id === currentStep;
        const isCompleted = step.id < currentStep;

        return (
          <Fragment key={step.id}>
            {index > 0 && (
              <div
                className={`
                  mx-1 mt-[17px] h-[2px]
                  min-w-3 flex-1
                  sm:mx-2
                  lg:w-[80px] lg:flex-none
                  ${
                    step.id <= currentStep
                      ? "bg-[#a855f7]"
                      : "bg-[#2a2a45]"
                  }
                `}
              />
            )}

            <div
              aria-current={isActive ? "step" : undefined}
              className="
                flex shrink-0 flex-col
                items-center gap-1
              "
            >
              <div
                className={`
                  flex size-9 items-center
                  justify-center rounded-full
                  text-sm font-bold
                  ${
                    isActive || isCompleted
                      ? `
                        bg-[linear-gradient(135deg,#a855f7,#ec4899)]
                        text-white
                      `
                      : `
                        border-2 border-[#2a2a45]
                        bg-[#1e1e32]
                        text-[#6b7280]
                      `
                  }
                `}
              >
                {step.id}
              </div>

              <span
                className={`
                  max-w-[80px] text-center
                  text-[10px] leading-4
                  sm:max-w-none sm:text-[12px]
                  ${
                    isActive
                      ? "text-[#c084fc]"
                      : "text-[#6b7280]"
                  }
                `}
              >
                {step.label}
              </span>
            </div>
          </Fragment>
        );
      })}
    </nav>
  );
}
