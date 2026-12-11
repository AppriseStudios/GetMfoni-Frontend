"use client";

import { useEffect, useState } from "react";

import ExportVideoPreview from "./components/ExportVideoPreview";
import ExportProjectDetails from "./components/ExportProjectDetails";
import ExportSettings from "./components/ExportSettings";
import ExportPageHeader from "./components/ExportPageHeader";
import ExportConfirmationDialog from "./components/ExportConfirmationDialog";
import UpgradeDialog from "./components/UpgradeDialog";
import ExportStatusMessage from "./components/ExportStatusMessage";

import {
  DEFAULT_PROJECT,
  DEFAULT_EXPORT_CONFIG,
  EXPORT_CREDITS,
  AVAILABLE_CREDITS,
} from "./export.data";

import type {
  ExportProject,
  ExportConfig,
  ExportRequest,
} from "./export.types";

import type { EditorDraft } from "@/components/editor/editor.types";
import { EDITOR_STORAGE_KEY } from "@/components/editor/editor.data";

export default function ExportVideo() {
  const [project, setProject] = useState<ExportProject>(DEFAULT_PROJECT);
  const [config, setConfig] = useState<ExportConfig>(DEFAULT_EXPORT_CONFIG);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false);
  const [message, setMessage] = useState("");

  const credits = AVAILABLE_CREDITS;
  const exportCost = EXPORT_CREDITS;

  useEffect(() => {
    try {
      const stored = localStorage.getItem(EDITOR_STORAGE_KEY);
      if (!stored) return;

      const draft = JSON.parse(stored) as EditorDraft;
      setProject((previous) => ({
        ...previous,
        title: draft.title.replace(/\s*\(Music Video\)$/, ""),
        duration: draft.duration,
        thumbnail: draft.clips?.[0]?.image ?? previous.thumbnail,
        saved: true,
      }));

      if (draft.aspectRatio) {
        setConfig((previous) => ({ ...previous, aspectRatio: draft.aspectRatio }));
      }
    } catch {
      setMessage("Unable to load the saved video project.");
    }
  }, []);

  const handleTitleChange = (title: string) => {
    setProject((previous) => ({ ...previous, title, saved: false }));
  };

  const saveProject = () => {
    try {
      const stored = localStorage.getItem(EDITOR_STORAGE_KEY);
      if (stored) {
        const draft = JSON.parse(stored);
        localStorage.setItem(
          EDITOR_STORAGE_KEY,
          JSON.stringify({ ...draft, title: project.title }),
        );
      }

      localStorage.setItem(
        "getmfoni-export-project",
        JSON.stringify({ ...project, saved: true }),
      );
      setProject((previous) => ({ ...previous, saved: true }));
      return true;
    } catch {
      setMessage("Unable to save project changes.");
      return false;
    }
  };

  const handleExport = () => {
    if (!project.title.trim()) {
      setMessage("Please enter a video title.");
      return;
    }
    if (credits < exportCost) {
      setMessage("You do not have enough credits.");
      return;
    }
    if (!project.saved && !saveProject()) return;
    setShowExportDialog(true);
  };

  const handleSaveExport = () => {
    const payload: ExportRequest = {
      projectId: project.id,
      title: project.title,
      settings: config,
    };

    try {
      localStorage.setItem("getmfoni-export-request", JSON.stringify(payload));
      setShowExportDialog(false);
      setMessage("Export settings saved. Video rendering API is not connected yet.");
    } catch {
      setMessage("Unable to save export settings.");
    }
  };

  return (
    <div className="flex min-h-[calc(100dvh-72px)] w-full flex-col bg-[#12121f] text-white xl:flex-row">
      <main className="flex min-w-0 flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <ExportPageHeader project={project} />
        <ExportVideoPreview
          thumbnail={project.thumbnail}
          duration={project.duration}
          videoUrl={project.videoUrl}
        />
        <ExportProjectDetails project={project} onTitleChange={handleTitleChange} />
      </main>

      <ExportSettings
        config={config}
        credits={credits}
        exportCost={exportCost}
        isPro={false}
        onChange={setConfig}
        onExport={handleExport}
        onUpgrade={() => setShowUpgradeDialog(true)}
      />

      <ExportStatusMessage message={message} onDismiss={() => setMessage("")} />

      {showExportDialog && (
        <ExportConfirmationDialog
          project={project}
          config={config}
          exportCost={exportCost}
          onClose={() => setShowExportDialog(false)}
          onSave={handleSaveExport}
        />
      )}

      {showUpgradeDialog && (
        <UpgradeDialog onClose={() => setShowUpgradeDialog(false)} />
      )}
    </div>
  );
}
