
"use client";

import type { ReactNode } from "react";
import { Coins } from "lucide-react";

import ExportOption from "./ExportOption";

import {
  EXPORT_ICON_PATH,
  formatOptions,
  resolutionOptions,
  aspectRatioOptions,
  qualityOptions,
} from "../export.data";

import type { ExportConfig } from "../export.types";

interface ExportSettingsProps {
  config: ExportConfig;
  credits: number;
  exportCost: number;
  isPro?: boolean;
  isExporting?: boolean;
  onChange: (config: ExportConfig) => void;
  onExport: () => void;
  onUpgrade: () => void;
}

function SettingsSection({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="flex items-center gap-2 text-sm font-semibold">
        <img
          src={`${EXPORT_ICON_PATH}/${icon}`}
          alt=""
        />

        {title}
      </h3>

      {children}
    </section>
  );
}

export default function ExportSettings({
  config,
  credits,
  exportCost,
  isPro = false,
  isExporting = false,
  onChange,
  onExport,
  onUpgrade,
}: ExportSettingsProps) {
  const insufficientCredits = credits < exportCost;

  return (
    <aside
      className="
        flex w-full shrink-0 flex-col
        gap-5 border-t border-[#2a2a45]
        bg-[#16162a] p-4 sm:p-6
        xl:w-[400px] xl:border-l xl:border-t-0
      "
    >
      {/* Panel Heading */}

      <div className="flex items-center gap-3 pb-1">
        <span
          className="
            flex size-9 items-center justify-center
            rounded-full border border-[#2a2a45]
            bg-[#1e1e32]
          "
        >
          <img
            src={`${EXPORT_ICON_PATH}/settings.svg`}
            alt=""
          />
        </span>

        <h2 className="text-lg font-bold leading-7">
          Export Settings
        </h2>
      </div>

      {/* Format */}

      <SettingsSection title="Format" icon="monitor.svg">
        <div className="grid grid-cols-3 gap-2">
          {formatOptions.map((format) => (
            <ExportOption
              key={format}
              selected={config.format === format}
              onClick={() =>
                onChange({ ...config, format })
              }
              inlineCheck
              className="h-11 gap-2 text-sm font-semibold"
            >
              {format}
            </ExportOption>
          ))}
        </div>
      </SettingsSection>

      {/* Resolution */}

      <SettingsSection
        title="Resolution"
        icon="monitor.svg"
      >
        <div className="grid grid-cols-3 gap-2">
          {resolutionOptions.map((option) => (
            <ExportOption
              key={option.value}
              selected={config.resolution === option.value}
              pro={option.pro && !isPro}
              onClick={() => {
                if (option.pro && !isPro) {
                  onUpgrade();
                  return;
                }

                onChange({
                  ...config,
                  resolution: option.value,
                });
              }}
              className="
                min-h-[66px] flex-col gap-0.5
                px-1 py-3.5
              "
            >
              <span className="text-sm font-semibold">
                {option.value}
              </span>

              <span className="text-[11px] leading-4 text-[#a7a5b2]">
                {option.dimensions}
              </span>
            </ExportOption>
          ))}
        </div>
      </SettingsSection>

      {/* Aspect Ratio */}

      <SettingsSection
        title="Aspect Ratio"
        icon="crop.svg"
      >
        <div className="grid grid-cols-4 gap-2">
          {aspectRatioOptions.map((option) => (
            <ExportOption
              key={option.value}
              selected={config.aspectRatio === option.value}
              onClick={() =>
                onChange({
                  ...config,
                  aspectRatio: option.value,
                })
              }
              className="h-[68px] flex-col gap-1.5"
            >
              <span className="flex size-[18px] items-center justify-center">
                <img
                  src={`${EXPORT_ICON_PATH}/${option.icon}`}
                  alt=""
                  className={
                    config.aspectRatio === option.value
                      ? "brightness-0 invert"
                      : ""
                  }
                />
              </span>

              <span className="text-xs font-semibold">
                {option.value}
              </span>
            </ExportOption>
          ))}
        </div>
      </SettingsSection>

      {/* Quality */}

      <SettingsSection title="Quality" icon="quality.svg">
        <div
          role="radiogroup"
          aria-label="Export quality"
          className="
            overflow-hidden rounded-[12px]
            border border-[#2a2a45]
          "
        >
          {qualityOptions.map((option) => {
            const selected =
              config.quality === option.value;

            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() =>
                  onChange({
                    ...config,
                    quality: option.value,
                  })
                }
                className={`
                  flex min-h-[66px] w-full
                  items-center justify-between
                  border-b border-[#2a2a45]
                  px-4 py-3 text-left
                  last:border-b-0
                  ${
                    selected
                      ? "bg-[#a855f7]/5"
                      : "hover:bg-[#1e1e32]"
                  }
                `}
              >
                <div>
                  <p
                    className={`
                      text-sm font-semibold leading-5
                      ${
                        selected
                          ? "text-white"
                          : "text-[#a7a5b2]"
                      }
                    `}
                  >
                    {option.value}
                  </p>

                  <p className="text-xs leading-4 text-[#a7a5b2]">
                    {option.description}
                  </p>
                </div>

                <span
                  className={`
                    flex size-5 shrink-0 items-center
                    justify-center rounded-full border-2
                    ${
                      selected
                        ? "border-transparent bg-gradient-to-br from-[#a855f7] to-[#ec4899]"
                        : "border-[#2a2a45]"
                    }
                  `}
                >
                  {selected && (
                    <span className="size-2 rounded-full bg-white" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </SettingsSection>

      {/* Credits */}

      <div
        className="
          flex min-h-[50px] flex-wrap items-center
          justify-between gap-2 rounded-[12px]
          border border-[#2a2a45] bg-[#1e1e32]
          px-4 py-3
        "
      >
        <div className="flex items-center gap-2">
          <span
            className="
              flex size-6 items-center justify-center
              rounded-full bg-gradient-to-br
              from-[#f59e0b] to-[#f97316]
            "
          >
            <Coins size={13} />
          </span>

          <span className="text-xs">Export:</span>

          <span className="text-sm font-semibold text-[#ec4899]">
            {exportCost} Credits
          </span>
        </div>

        <p className="text-xs text-[#a7a5b2]">
          Available:{" "}
          <span className="font-semibold text-white">
            {credits} Credits
          </span>
        </p>
      </div>

      {/* Export Button */}

      <button
        type="button"
        disabled={isExporting || insufficientCredits}
        onClick={onExport}
        className="
          flex h-14 w-full items-center
          justify-center gap-2 rounded-full
          bg-gradient-to-r from-[#a855f7]
          to-[#ec4899] text-base font-semibold
          transition-opacity hover:opacity-90
          disabled:cursor-not-allowed disabled:opacity-50
        "
      >
        <img
          src={`${EXPORT_ICON_PATH}/export.svg`}
          alt=""
        />

        {isExporting
          ? "Exporting..."
          : `Export Video (${exportCost} Credits)`}
      </button>

      {insufficientCredits && (
        <p className="text-center text-xs text-[#ec4899]">
          You do not have enough credits to export.
        </p>
      )}
    </aside>
  );
}
