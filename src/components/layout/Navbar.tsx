
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full bg-[#111116]">
      <nav
        aria-label="Main navigation"
        className="flex min-h-[70px] items-center justify-between px-4 py-4 sm:px-6 lg:px-10"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-4"
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            className="flex h-6 items-end gap-[2px]"
            aria-hidden="true"
          >
            <span className="h-3 w-1 rounded-[2px] bg-[#783bdb]" />
            <span className="h-[18px] w-1 rounded-[2px] bg-[#783bdb]" />
            <span className="h-6 w-1 rounded-[2px] bg-[#e43dad]" />
            <span className="h-[18px] w-1 rounded-[2px] bg-[#783bdb]" />
            <span className="h-3 w-1 rounded-[2px] bg-[#783bdb]" />
          </div>

          <div className="flex flex-col">
            <span className="text-[16px] font-bold leading-5 text-white">
              GetMfoni™
            </span>

            <span className="text-[12px] font-normal leading-[15px] text-[#a7a5b2]">
              by Apprise Studios
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[14px] font-medium leading-5 text-[#a7a5b2] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop authentication buttons */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Link
            href="/signin"
            className="flex h-[38px] items-center justify-center rounded-[14px] border border-[#30303d] px-4 text-[14px] font-medium leading-5 text-white transition-colors hover:bg-white/5"
          >
            Sign In
          </Link>

          <Link
            href="/signup"
            className="flex h-9 items-center justify-center gap-[6px] rounded-[14px] bg-linear-to-r from-[#783bdb] to-[#e43dad] px-4 text-[14px] font-semibold leading-5 text-white transition-opacity hover:opacity-90"
          >
            Get Started

            <Image
              src="/icons/arrow-right.svg"
              alt=""
              width={14}
              height={20}
              className="object-contain"
            />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="flex size-10 items-center justify-center rounded-xl border border-[#30303d] text-white transition-colors hover:bg-white/5 lg:hidden"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-0 top-full w-full border-y border-[#30303d] bg-[#111116] px-4 py-5 shadow-xl sm:px-6 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-[14px] font-medium text-[#a7a5b2] transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-[#30303d] pt-4">
            <Link
              href="/signin"
              onClick={() => setIsMenuOpen(false)}
              className="flex h-11 items-center justify-center rounded-[14px] border border-[#30303d] text-sm font-medium text-white hover:bg-white/5"
            >
              Sign In
            </Link>

            <Link
              href="/signup"
              onClick={() => setIsMenuOpen(false)}
              className="flex h-11 items-center justify-center gap-[6px] rounded-[14px] bg-linear-to-r from-[#783bdb] to-[#e43dad] text-sm font-semibold text-white hover:opacity-90"
            >
              Get Started

              <Image
                src="/icons/arrow-right.svg"
                alt=""
                width={14}
                height={20}
                className="object-contain"
              />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
