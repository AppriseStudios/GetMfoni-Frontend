
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const ICONS = "/icons/help-center";
const IMAGES = "/images/help-center";

const questions = [
  {
    question: "How do credits work? How many videos do I get?",
    answer:
      "The number of videos you can create depends on your plan, available credits and selected video format. Check your plan details for more information.",
  },
  {
    question: "Do I need to provide my own footage?",
    answer:
      "Depending on the video format, you can use available library footage or upload your own visuals.",
  },
  {
    question: "Can I edit my video after creating it?",
    answer:
      "Open your project in the workspace to check the available editing options.",
  },
  {
    question: "What audio formats can I upload?",
    answer:
      "Check the supported audio formats displayed when uploading your track.",
  },
  {
    question: "How long does video rendering take?",
    answer:
      "Rendering time depends on the video length, resolution and processing requirements.",
  },
];

interface Tutorial {
  id: number;
  subtitle: string;
  title: string;
  image: string;
  duration: string;
  videoUrl?: string;
}

const tutorials: Tutorial[] = [
  {
    id: 1,
    subtitle: "How to Make a",
    title: "Music Video",
    image: "music-video.png",
    duration: "04:21",
  },
  {
    id: 2,
    subtitle: "How to Create an",
    title: "Artwork Video",
    image: "artwork-video.png",
    duration: "03:36",
  },
  {
    id: 3,
    subtitle: "How to Make a",
    title: "Spotify Canvas",
    image: "spotify-canvas.png",
    duration: "02:58",
  },
  {
    id: 4,
    subtitle: "How to Create a",
    title: "Lyric Video",
    image: "lyric-video.png",
    duration: "05:10",
  },
];

interface HelpCenterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onFeedback: () => void;
  articlesHref?: string;
  tutorialsHref?: string;
  supportHref?: string;
//   feedbackHref?: string;
}

export default function HelpCenterSidebar({
  isOpen,
  onClose,
  onFeedback,
  articlesHref = "/help",
  tutorialsHref = "/tutorials",
  supportHref = "/support",

}: HelpCenterSidebarProps) {
  const [search, setSearch] = useState("");
  const [activeQuestion, setActiveQuestion] =
    useState<number | null>(null);

  const [selectedTutorial, setSelectedTutorial] =
    useState<Tutorial | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const query = search.trim().toLowerCase();

  const filteredQuestions = questions
    .map((item, index) => ({ ...item, index }))
    .filter(
      (item) =>
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query)
    );

  const filteredTutorials = tutorials.filter((item) =>
    `${item.subtitle} ${item.title}`
      .toLowerCase()
      .includes(query)
  );

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    setSelectedTutorial(null);
    setSearch("");
    setActiveQuestion(null);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="GetMfoni Help Center"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
      className="
        fixed inset-y-0 left-auto right-0
        m-0 h-dvh max-h-dvh
        w-full max-w-[320px]
        overflow-hidden border-0
        bg-transparent p-0 text-white
        backdrop:bg-black/50
        sm:inset-y-4 sm:right-4
        sm:h-[calc(100dvh-32px)]
        sm:max-h-[979px]
      "
    >
      <aside
        className="
          flex h-full w-full flex-col
          overflow-hidden rounded-2xl
          border border-[#2a2a45]
          bg-[#1a1a2e]
        "
      >
        {/* Header */}

        <header
          className="
            flex shrink-0 items-center
            justify-between border-b
            border-[#2a2a45]
            px-5 py-4
          "
        >
          <div className="flex items-center gap-3">
            {/* GetMfoni Waveform Logo */}

            <div
              className="flex items-end gap-[2px]"
              aria-hidden="true"
            >
              <span className="h-2 w-[3px] rounded-sm bg-[#783bdb]" />
              <span className="h-3 w-[3px] rounded-sm bg-[#783bdb]" />
              <span className="h-4 w-[3px] rounded-sm bg-[#e43dad]" />
              <span className="h-3 w-[3px] rounded-sm bg-[#783bdb]" />
              <span className="h-2 w-[3px] rounded-sm bg-[#783bdb]" />
            </div>

            <h2 className="text-base font-bold leading-6 text-white">
              Help Center
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close help center"
            onClick={handleClose}
            className="
              flex size-5 items-center
              justify-center rounded
              transition-opacity hover:opacity-70
            "
          >
            <img
              src={`${ICONS}/close.svg`}
              alt=""
            />
          </button>
        </header>

        {/* Scrollable Sidebar Content */}

        <div
          className="
            help-center-scrollbar
            flex min-h-0 flex-1 flex-col
            gap-4 overflow-y-auto
            px-5 py-4
          "
        >
          {/* Description */}

          <p className="text-xs leading-4 text-[#a7a5b2]">
            Find guides, answers and support for GetMfoni.
          </p>

          {/* Search */}

          <div
            className="
              flex w-full items-center gap-2
              rounded-full border border-[#2a2a45]
              bg-[#252538] px-[17px] py-3
              transition-colors
              focus-within:border-[#a855f7]
            "
          >
            <img
              src={`${ICONS}/search.svg`}
              alt=""
              className="shrink-0"
            />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search for help articles..."
              aria-label="Search for help articles"
              className="
                min-w-0 flex-1 bg-transparent
                text-sm leading-5 text-white
                outline-none
                placeholder:text-[#a7a5b2]
              "
            />
          </div>

          {/* Commonly Asked Questions */}

          <section className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold leading-5 text-white">
              Commonly asked questions
            </h3>

            <div className="flex flex-col">
              {filteredQuestions.map((item) => {
                const expanded =
                  activeQuestion === item.index;

                return (
                  <div
                    key={item.index}
                    className="border-b border-[#2a2a45]"
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`help-answer-${item.index}`}
                      onClick={() =>
                        setActiveQuestion(
                          expanded ? null : item.index
                        )
                      }
                      className="
                        group flex w-full items-center
                        justify-between gap-2 py-3
                        text-left text-sm leading-5
                        text-white transition-colors
                        hover:text-[#c084fc]
                      "
                    >
                      <span className="flex-1">
                        {item.question}
                      </span>

                      <span
                        className={`
                          shrink-0 transition-transform
                          duration-200
                          ${expanded ? "rotate-90" : ""}
                        `}
                      >
                        <img
                          src={`${ICONS}/chevron.svg`}
                          alt=""
                        />
                      </span>
                    </button>

                    {expanded && (
                      <p
                        id={`help-answer-${item.index}`}
                        className="
                          pb-3 pr-2 text-xs
                          leading-[19px]
                          text-[#a7a5b2]
                        "
                      >
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}

              {filteredQuestions.length === 0 && (
                <p className="py-3 text-xs text-[#a7a5b2]">
                  No matching help articles found.
                </p>
              )}
            </div>

            <Link
              href={articlesHref}
              onClick={handleClose}
              className="
                w-fit text-sm leading-5
                text-[#a855f7]
                transition-colors hover:text-[#c084fc]
              "
            >
              See all help articles →
            </Link>
          </section>

          {/* Video Tutorials */}

          <section className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold leading-5 text-white">
              Guides to get started
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {filteredTutorials.map((tutorial) => (
                <button
                  key={tutorial.id}
                  type="button"
                  onClick={() =>
                    setSelectedTutorial(tutorial)
                  }
                  className="
                    group flex min-w-0 flex-col
                    overflow-hidden rounded-[9px]
                    border border-[#2a2a45]
                    bg-[#252538] text-left
                    transition-colors
                    hover:border-[#783bdb]
                  "
                >
                  {/* Tutorial Thumbnail */}

                  <div className="relative aspect-video w-full overflow-hidden">
                    <img
                      src={`${IMAGES}/${tutorial.image}`}
                      alt={`${tutorial.title} tutorial`}
                      className="
                        absolute left-0 top-[-9.26%]
                        h-[118.51%] w-full max-w-none
                        object-cover transition-transform
                        duration-300 group-hover:scale-105
                      "
                    />

                    {/* Play Button */}

                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        className="
                          flex size-8 items-center
                          justify-center rounded-full
                          border border-white/50
                          bg-white/20
                          transition-colors
                          group-hover:bg-white/30
                        "
                      >
                        <img
                          src={`${ICONS}/play.svg`}
                          alt=""
                        />
                      </span>
                    </div>

                    {/* Duration */}

                    <span
                      className="
                        absolute bottom-1.5 right-1.5
                        rounded-md bg-black/75
                        px-1.5 py-0.5 text-xs
                        font-semibold leading-4
                        text-white
                      "
                    >
                      {tutorial.duration}
                    </span>
                  </div>

                  {/* Tutorial Title */}

                  <div className="w-full p-2.5">
                    <p className="text-xs leading-[15px] text-[#a7a5b2]">
                      {tutorial.subtitle}
                    </p>

                    <p className="text-xs font-bold leading-[15px] text-white">
                      {tutorial.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {filteredTutorials.length === 0 && (
              <p className="text-xs text-[#a7a5b2]">
                No matching tutorials found.
              </p>
            )}

            <Link
              href={tutorialsHref}
              onClick={handleClose}
              className="
                w-fit text-sm leading-5
                text-[#a855f7]
                transition-colors hover:text-[#c084fc]
              "
            >
              View all video tutorials →
            </Link>
          </section>

          {/* Support and Feedback */}

          <div
            className="
              mt-auto flex flex-col gap-2
              border-t border-[#2a2a45] pt-2
            "
          >
            <p className="text-center text-xs leading-4 text-[#a7a5b2]">
              Can&apos;t find what you&apos;re looking for?
            </p>

            {/* Submit Help Request */}

            <Link
              href={supportHref}
              onClick={handleClose}
              className="
                flex min-h-12 w-full items-center
                justify-center gap-2 rounded-full
                bg-gradient-to-r from-[#a855f7]
                to-[#ec4899] px-4 py-3.5
                text-sm font-semibold leading-5
                text-white transition-opacity
                hover:opacity-90
              "
            >
              <img
                src={`${ICONS}/support.svg`}
                alt=""
              />

              Submit Help Request
            </Link>

            {/* Leave Feedback */}

            <button
              type="button"
              onClick={onFeedback}
              className="
                flex min-h-[46px] w-full
                items-center justify-center gap-2
                rounded-full border border-[#2a2a45]
                px-4 py-3 text-sm font-semibold
                leading-5 text-white
                transition-colors hover:bg-[#252538]
              "
            >
              <img
                src={`${ICONS}/feedback.svg`}
                alt=""
              />

              Leave Feedback
            </button>
          </div>
        </div>

        {/* Tutorial Preview */}

        {selectedTutorial && (
          <div
            className="
              absolute inset-0 z-20 flex
              items-center justify-center
              rounded-2xl bg-black/80 p-3
              backdrop-blur-sm
            "
          >
            <div
              className="
                w-full overflow-hidden rounded-xl
                border border-[#2a2a45]
                bg-[#1a1a2e] p-3
              "
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">
                  {selectedTutorial.title}
                </h3>

                <button
                  type="button"
                  autoFocus
                  aria-label="Close tutorial"
                  onClick={() =>
                    setSelectedTutorial(null)
                  }
                >
                  <img
                    src={`${ICONS}/close.svg`}
                    alt=""
                  />
                </button>
              </div>

              {selectedTutorial.videoUrl ? (
                <video
                  src={selectedTutorial.videoUrl}
                  poster={`${IMAGES}/${selectedTutorial.image}`}
                  controls
                  autoPlay
                  playsInline
                  className="aspect-video w-full rounded-lg bg-black"
                />
              ) : (
                <>
                  <img
                    src={`${IMAGES}/${selectedTutorial.image}`}
                    alt={selectedTutorial.title}
                    className="aspect-video w-full rounded-lg object-cover"
                  />

                  <p className="mt-3 text-center text-xs text-[#a7a5b2]">
                    Tutorial video coming soon.
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </aside>
    </dialog>
  );
}
