import Link from "next/link";

interface AuthRouteNoticeProps {
  title: string;
  message: string;
}

export default function AuthRouteNotice({
  title,
  message,
}: AuthRouteNoticeProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#12121f] px-4 text-white">
      <section className="w-full max-w-lg rounded-2xl border border-[#2a2a45] bg-[#1e1e32] p-8 text-center">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-[#a7a5b2]">{message}</p>
        <Link
          href="/signin"
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-[#a855f7] to-[#ec4899] px-6 text-sm font-semibold"
        >
          Back to Sign In
        </Link>
      </section>
    </main>
  );
}
