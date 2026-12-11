
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";

import ChooseStyleHeader from "@/components/dashboard/create-video/music-video/choose-style/ChooseStyleHeader";

import VideoStyleSection from "@/components/dashboard/create-video/music-video/choose-style/VideoStyleSection";

import ChooseStyleFooter from "@/components/dashboard/create-video/music-video/choose-style/ChooseStyleFooter";

import {
  popularStyles,
  moreStyles,
  videoStyles,
  STYLE_STORAGE_KEY,
} from "@/components/dashboard/create-video/music-video/choose-style/video-style.data";

import type {
  VideoStyleId,
  SelectedVideoStyle,
} from "@/components/dashboard/create-video/music-video/choose-style/video-style.types";

const DRAFT_KEY = "getmfoni-music-video-draft";

const BASE_ROUTE =
  "/dashboard/create-video/music-video";

export default function ChooseStylePage() {
  const router = useRouter();

  // ====================================
  // STATES
  // ====================================

  const [selectedStyle, setSelectedStyle] =
    useState<VideoStyleId>("cinematic");

  const [error, setError] = useState("");

  // ====================================
  // RESTORE PREVIOUSLY SELECTED STYLE
  // ====================================

  useEffect(() => {
    try {
      const storedStyle = localStorage.getItem(
        STYLE_STORAGE_KEY
      );

      if (!storedStyle) return;

      const parsed: SelectedVideoStyle =
        JSON.parse(storedStyle);

      const isValid = videoStyles.some(
        (style) => style.id === parsed.id
      );

      if (isValid) {
        setSelectedStyle(parsed.id);
      }
    } catch {
      // Keep Cinematic as the default style.
    }
  }, []);

  // ====================================
  // SAVE SELECTED STYLE
  // ====================================

  const saveSelectedStyle = (
    id: VideoStyleId
  ): boolean => {
    const style = videoStyles.find(
      (item) => item.id === id
    );

    if (!style) {
      setError("Please select a valid video style.");
      return false;
    }

    const selectedStyleData: SelectedVideoStyle = {
      id: style.id,
      name: style.name,
      selectedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        STYLE_STORAGE_KEY,
        JSON.stringify(selectedStyleData)
      );

      return true;
    } catch {
      setError("Unable to save your selected style.");
      return false;
    }
  };

  // ====================================
  // HANDLE STYLE SELECTION
  // ====================================

  const handleStyleSelect = (id: VideoStyleId) => {
    setSelectedStyle(id);
    setError("");

    saveSelectedStyle(id);
  };

  // ====================================
  // UPDATE MUSIC VIDEO DRAFT
  // ====================================

  const updateDraft = (step: number): boolean => {
    const style = videoStyles.find(
      (item) => item.id === selectedStyle
    );

    if (!style) return false;

    try {
      const storedDraft = localStorage.getItem(
        DRAFT_KEY
      );

      const existingDraft = storedDraft
        ? JSON.parse(storedDraft)
        : {};

      const updatedDraft = {
        ...existingDraft,
        type: "music-video",
        step,
        style: {
          id: style.id,
          name: style.name,
        },
        updatedAt: new Date().toISOString(),
      };

      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify(updatedDraft)
      );

      return true;
    } catch {
      setError("Unable to update your video draft.");
      return false;
    }
  };

  // ====================================
  // GO BACK TO STEP 1
  // ====================================

  const handleBack = () => {
    if (!saveSelectedStyle(selectedStyle)) return;

    if (!updateDraft(1)) return;

    router.push(BASE_ROUTE);
  };

  // ====================================
  // CONTINUE TO STEP 3
  // ====================================

  const handleContinue = () => {
    setError("");

    if (!saveSelectedStyle(selectedStyle)) return;

    if (!updateDraft(3)) return;

    router.push(`${BASE_ROUTE}/add-clips`);
  };

  return (
    <main
      className="
        flex min-h-[calc(100dvh-71px)]
        w-full min-w-0 flex-col gap-6
        bg-[#12121f]
        px-4 py-6 text-white
        sm:px-6 xl:px-8
      "
    >
      {/* Page Header */}

      <ChooseStyleHeader />

      {/* Video Styles */}

      <div
        className="
          flex w-full min-w-0
          flex-1 flex-col gap-6
        "
      >
        {/* Popular Styles */}

        <VideoStyleSection
          title="Popular Styles"
          styles={popularStyles}
          selectedStyle={selectedStyle}
          onSelect={handleStyleSelect}
        />

        {/* More Styles */}

        <VideoStyleSection
          title="More Styles"
          styles={moreStyles}
          selectedStyle={selectedStyle}
          onSelect={handleStyleSelect}
        />

        {/* Error Message */}

        {error && (
          <div
            role="alert"
            className="
              flex items-center gap-2
              rounded-xl border
              border-red-500/20
              bg-red-500/10
              p-3 text-sm text-red-400
            "
          >
            <AlertCircle
              size={18}
              className="shrink-0"
            />

            {error}
          </div>
        )}
      </div>

      {/* Footer Navigation */}

      <ChooseStyleFooter
        onBack={handleBack}
        onContinue={handleContinue}
      />
    </main>
  );
}
