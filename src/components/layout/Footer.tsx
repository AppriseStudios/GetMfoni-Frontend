
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

interface FooterLink {
  label: string;
  href?: string;
}

interface FooterGroup {
  title: string;
  width: string;
  links: FooterLink[];
}

const footerGroups: FooterGroup[] = [
  {
    title: "Product",
    width: "xl:w-[96px]",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Templates" },
      { label: "Library" },
    ],
  },
  {
    title: "Resources",
    width: "xl:w-[97px]",
    links: [
      { label: "How It Works", href: "/#how-it-works" },
      { label: "FAQ", href: "/#faq" },
      { label: "Help Center" },
      { label: "Guides" },
    ],
  },
  {
    title: "Company",
    width: "xl:w-[170px]",
    links: [
      { label: "About Apprise Studios" },
      { label: "Contact" },
      { label: "Privacy Policy" },
    ],
  },
  {
    title: "Legal",
    width: "xl:w-[146px]",
    links: [
      { label: "Terms of Service" },
      { label: "Privacy Policy" },
      { label: "Cookie Policy" },
    ],
  },
];

const socialLinks = [
  {
    name: "Instagram",
    icon: "/icons/footer/instagram.svg",
    width: 15,
    height: 15,
  },
  {
    name: "Twitter",
    icon: "/icons/footer/twitter.svg",
    width: 15,
    height: 15,
  },
  {
    name: "YouTube",
    icon: "/icons/footer/youtube.svg",
    width: 15,
    height: 11,
  },
  {
    name: "Music",
    icon: "/icons/footer/music.svg",
    width: 13,
    height: 13,
  },
];

function FooterLogo() {
  return (
    <Link
      href="/"
      aria-label="GetMfoni homepage"
      className="inline-flex items-center gap-3"
    >
      {/* Original waveform logo */}
      <span
        aria-hidden="true"
        className="flex shrink-0 items-end gap-[2px]"
      >
        <span className="h-2 w-[3px] rounded-[2px] bg-[#783bdb]" />

        <span className="h-3 w-[3px] rounded-[2px] bg-[#783bdb]" />

        <span className="h-4 w-[3px] rounded-[2px] bg-[#e43dad]" />

        <span className="h-3 w-[3px] rounded-[2px] bg-[#783bdb]" />

        <span className="h-2 w-[3px] rounded-[2px] bg-[#783bdb]" />
      </span>

      <span className="text-[14px] font-bold leading-5 text-white">
        GetMfoni™
      </span>
    </Link>
  );
}

function SocialLinks() {
  return (
    <div
      aria-label="Social media"
      className="flex flex-wrap items-center gap-3 pt-2"
    >
      {socialLinks.map((social) => (
        <button
          key={social.name}
          type="button"
          disabled
          aria-label={social.name}
          className="
            flex size-8 shrink-0
            items-center justify-center
            rounded-[14px]
            border border-[#30303d]
            bg-[#1d1d29]
          "
        >
          <Image
            src={social.icon}
            alt=""
            width={social.width}
            height={social.height}
            className="object-contain"
          />
        </button>
      ))}
    </div>
  );
}

function FooterColumn({ group }: { group: FooterGroup }) {
  return (
    <div
      className={`
        flex min-w-0 flex-col gap-4
        xl:shrink-0 ${group.width}
      `}
    >
      {/* Column heading */}
      <h2
        className="
          text-[12px] font-bold
          uppercase leading-4
          tracking-[0.6px] text-white
        "
      >
        {group.title}
      </h2>

      {/* Navigation links */}
      <ul className="flex flex-col gap-[10px]">
        {group.links.map((link) => (
          <li key={link.label}>
            {link.href ? (
              <Link
                href={link.href}
                className="
                  block text-[14px]
                  font-normal leading-5
                  text-[#a7a5b2]
                  transition-colors duration-200
                  hover:text-white
                "
              >
                {link.label}
              </Link>
            ) : (
              <span
                className="
                  block text-[14px]
                  font-normal leading-5
                  text-[#a7a5b2]
                "
              >
                {link.label}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer
      className="
        w-full border-t border-[#30303d]
        bg-[#0d0d12]
        py-8 sm:py-10 xl:py-12
      "
    >
      <Container>
        <div className="flex flex-col gap-10">

          {/* Main footer content */}
          <div
            className="
              flex flex-col gap-10
              xl:min-h-[252px]
              xl:flex-row xl:items-start
              xl:gap-16
            "
          >
            {/* Brand information */}
            <div
              className="
                flex w-full max-w-[320px]
                flex-col items-start gap-3
                xl:w-[313.3px] xl:shrink-0
              "
            >
              <FooterLogo />

              <p
                className="
                  text-[12px] font-normal
                  leading-[19.5px]
                  text-[#a7a5b2]
                "
              >
                A music visual creation platform for
                independent artists and labels.
              </p>

              <SocialLinks />
            </div>

            {/* Footer navigation */}
            <nav
              aria-label="Footer navigation"
              className="
                grid min-w-0 flex-1
                grid-cols-2
                gap-x-6 gap-y-8
                sm:grid-cols-4
                xl:flex xl:justify-end
                xl:gap-12
              "
            >
              {footerGroups.map((group) => (
                <FooterColumn
                  key={group.title}
                  group={group}
                />
              ))}
            </nav>
          </div>

          {/* Copyright section */}
          <div className="w-full border-t border-[#30303d] pt-6">
            <p
              className="
                text-[12px] font-normal
                leading-4 text-[#a7a5b2]
              "
            >
              © 2026 Apprise Studios. All rights reserved.
            </p>
          </div>

        </div>
      </Container>
    </footer>
  );
}
