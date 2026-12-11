import Link from "next/link";

export default function CreateVideoFormatNotice({
  format,
}: {
  format: string;
}) {
  return (
    <main className="flex min-h-[calc(100dvh-72px)] items-center justify-center bg-[#12121f] px-4 text-white">
      <section className="w-full max-w-lg rounded-2xl border border-[#2a2a45] bg-[#1e1e32] p-8 text-center">
        <h1 className="text-2xl font-bold">{format} is coming soon</h1>
        <p className="mt-3 text-sm leading-6 text-[#a7a5b2]">
          This video format does not have a creation workflow yet. You can start a music video instead.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard/create-video/music-video"
            className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-[#a855f7] to-[#ec4899] px-6 text-sm font-semibold"
          >
            Create a Music Video
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[#2a2a45] px-6 text-sm font-semibold"
          >
            Back to Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
