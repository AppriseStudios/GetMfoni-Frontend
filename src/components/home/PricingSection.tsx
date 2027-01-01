"use client";

import Link from "next/link";
import Container from "@/components/ui/Container";
import { singleVideos, yearlyPlans } from "@/lib/pricing";
import { useSession } from "@/lib/session";

const buttonGradient = "bg-[linear-gradient(90deg,#783bdb_0%,#e43dad_100%)]";

function PriceCard({
  name,
  price,
  unit,
  action,
  href,
  highlighted = false,
}: {
  name: string;
  price: string;
  unit: string;
  action: string;
  href: string;
  highlighted?: boolean;
}) {
  return (
    <article
      className={`flex h-full min-w-0 flex-col gap-4 rounded-[16px] border p-6 text-center ${
        highlighted
          ? "border-[#783bdb] bg-[linear-gradient(160deg,#2a1550_0%,#1a0d38_100%)]"
          : "border-[#30303d] bg-[#1d1d29]"
      }`}
    >
      <h4 className="text-[16px] font-bold leading-6 text-white">{name}</h4>
      <p className="mt-auto">
        <span className="text-[30px] font-bold leading-9 text-white">{price}</span>{" "}
        <span className="whitespace-nowrap text-[14px] leading-5 text-[#a7a5b2]">{unit}</span>
      </p>
      <Link
        href={href}
        aria-label={`${action}: ${name}`}
        className={`flex min-h-[42px] w-full items-center justify-center rounded-[50px] px-4 text-[14px] font-semibold leading-5 text-white transition hover:brightness-110 ${
          highlighted ? buttonGradient : "border border-[#30303d] hover:border-[#783bdb]"
        }`}
      >
        {action}
      </Link>
    </article>
  );
}

export default function PricingSection() {
  const session = useSession();
  const hrefFor = (path: string) => 
    session ? path : `/signup?next=${encodeURIComponent(path)}`;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="w-full scroll-mt-8 bg-[#171720] py-12 sm:py-16 xl:py-20"
    >
      <Container>
        <div className="flex flex-col gap-2 text-center">
          <h2
            id="pricing-heading"
            className="text-[24px] font-bold leading-[1.2] text-white sm:text-[28px] xl:text-[30px] xl:leading-9"
          >
            Plans for every creative journey
          </h2>
          <p className="text-[14px] leading-6 text-[#a7a5b2] sm:text-[16px]">
            Subscribe for the year, or pay for one video at a time. Prices are in US dollars.
          </p>
        </div>

        <h3 className="pb-5 pt-10 text-center text-[18px] font-semibold text-white">Yearly plans</h3>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {yearlyPlans.map((plan, index) => (
            <PriceCard
              key={plan.name}
              name={plan.name}
              price={plan.price}
              unit="per year"
              action="Get started"
              href={hrefFor("/dashboard")}
              highlighted={index === 0}
            />
          ))}
        </div>

        <h3 className="pb-5 pt-10 text-center text-[18px] font-semibold text-white">Single videos</h3>
        <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-5">
          {singleVideos.map((video) => (
            <PriceCard
              key={video.name}
              name={video.name}
              price={video.price}
              unit="each"
              action="Create"
              href={hrefFor(`/dashboard/create-video?type=${video.type}`)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
