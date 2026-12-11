
import Image from "next/image";
import Container from "@/components/ui/Container";

interface PricingPlan {
  name: string;
  price: number;
  description: string;
  features: string[];
  icon: string;
  popular?: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: 9,
    description: "Get started and create your first music visuals.",
    icon: "/icons/pricing/starter.svg",
    features: [
      "Access to core visual formats",
      "Standard rendering",
      "Get started with credits",
    ],
  },
  {
    name: "Artist",
    price: 29,
    description: "More creative power for active independent artists.",
    icon: "/icons/pricing/artist.svg",
    features: [
      "All visual formats",
      "Expanded style library",
      "Higher render priority",
    ],
    popular: true,
  },
  {
    name: "Studio",
    price: 79,
    description: "Built for labels, teams and high-volume releases.",
    icon: "/icons/pricing/artist.svg",
    features: [
      "Everything in Artist",
      "Team collaboration",
      "Advanced project management",
    ],
  },
];

const creditPacks = [
  {
    name: "Small Pack",
    description: "Top up with flexible credit packs.",
  },
  {
    name: "Medium Pack",
    description: "Add more credits.",
  },
  {
    name: "Large Pack",
    description: "For bigger projects.",
  },
];

const primaryGradient =
  "bg-[linear-gradient(135deg,#783bdb_0%,#e43dad_100%)]";

const buttonGradient =
  "bg-[linear-gradient(90deg,#783bdb_0%,#e43dad_100%)]";

function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <article
      className={`
        relative flex h-full min-h-[318px]
        min-w-0 flex-col rounded-[16px]
        border p-6
        ${
          plan.popular
            ? "border-[#783bdb] bg-[linear-gradient(159.972823deg,#2a1550_0%,#1a0d38_100%)]"
            : "border-[#30303d] bg-[#1d1d29]"
        }
      `}
    >
      {/* Most popular badge */}
      {plan.popular && (
        <span
          className={`
            absolute -top-3 left-1/2
            -translate-x-1/2 whitespace-nowrap
            rounded-full px-3 py-1
            text-[12px] font-bold leading-4
            text-white ${buttonGradient}
          `}
        >
          Most Popular
        </span>
      )}

      {/* Plan name and icon */}
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`
            flex size-8 shrink-0 items-center
            justify-center rounded-[14px]
            ${
              plan.popular
                ? primaryGradient
                : "bg-[#252535]"
            }
          `}
        >
          <Image
            src={plan.icon}
            alt=""
            width={16}
            height={16}
            className="object-contain"
          />
        </span>

        <h3 className="text-[16px] font-bold leading-6 text-white">
          {plan.name}
        </h3>
      </div>

      {/* Monthly price */}
      <div className="mb-1 flex items-baseline justify-center">
        <span className="text-[30px] font-bold leading-9 text-white">
          ${plan.price}
        </span>

        <span className="text-[14px] font-normal leading-5 text-[#a7a5b2]">
          /mo
        </span>
      </div>

      {/* Plan description */}
      <p
        className="
          mb-5 text-center text-[12px]
          font-normal leading-[19.5px]
          text-[#a7a5b2]
        "
      >
        {plan.description}
      </p>

      {/* Plan features */}
      <ul className="mb-6 flex flex-1 flex-col gap-[10px]">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2"
          >
            <span
              className={`
                mt-[2px] flex size-4 shrink-0
                items-center justify-center
                rounded-full
                ${
                  plan.popular
                    ? primaryGradient
                    : "bg-[#252535]"
                }
              `}
            >
              <Image
                src="/icons/pricing/check.svg"
                alt=""
                width={9}
                height={9}
              />
            </span>

            <span
              className="
                text-[12px] font-normal
                leading-5 text-[#a7a5b2]
              "
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* Choose plan button */}
      <button
        type="button"
        disabled
        className={`
          flex w-full shrink-0 items-center
          justify-center rounded-[50px]
          px-4 text-[14px] font-semibold
          leading-5 text-white
          ${
            plan.popular
              ? `h-10 ${buttonGradient}`
              : "h-[42px] border border-[#30303d]"
          }
        `}
      >
        Choose {plan.name}
      </button>
    </article>
  );
}

function CreditPacks() {
  return (
    <div className="flex w-full flex-col items-center gap-6 pt-8">

      {/* Credit pack heading */}
      <p className="text-center text-[14px] font-normal leading-5 text-[#a7a5b2]">
        Need more credits?
      </p>

      {/* Credit pack items */}
      <div
        className="
          flex w-full flex-col items-center
          justify-center gap-4
          sm:w-auto sm:flex-row sm:flex-wrap
          xl:gap-6
        "
      >
        {creditPacks.map((pack) => (
          <div
            key={pack.name}
            className="
              flex w-full items-center gap-3
              rounded-[50px]
              border border-[#30303d]
              bg-[#1d1d29]
              px-4 py-3 sm:w-auto
            "
          >
            {/* Credit pack icon */}
            <span
              className="
                flex size-8 shrink-0 items-center
                justify-center rounded-[14px]
                bg-[linear-gradient(135deg,#f59e0b_0%,#f97316_100%)]
              "
            >
              <Image
                src="/icons/pricing/credits.svg"
                alt=""
                width={16}
                height={16}
                className="object-contain"
              />
            </span>

            {/* Credit pack content */}
            <div className="flex min-w-0 flex-col">
              <h3 className="text-[14px] font-semibold leading-5 text-white">
                {pack.name}
              </h3>

              <p className="text-[12px] font-normal leading-4 text-[#a7a5b2]">
                {pack.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="
        w-full scroll-mt-8 bg-[#171720]
        py-12 sm:py-16 xl:py-20
      "
    >
      <Container>
        <div className="flex flex-col gap-2">

          {/* Section heading */}
          <h2
            id="pricing-heading"
            className="
              text-center text-[24px]
              font-bold leading-[1.2]
              text-white sm:text-[28px]
              xl:text-[30px] xl:leading-9
            "
          >
            Plans for every creative journey
          </h2>

          {/* Section description */}
          <p
            className="
              text-center text-[14px]
              font-normal leading-6
              text-[#a7a5b2] sm:text-[16px]
            "
          >
            Choose the plan that fits your release goals,
            with flexible credits to create more.
          </p>

          {/* Pricing cards */}
          <div
            className="
              grid grid-cols-1 gap-x-5
              gap-y-8 pt-12 lg:grid-cols-3
            "
          >
            {pricingPlans.map((plan) => (
              <PricingCard
                key={plan.name}
                plan={plan}
              />
            ))}
          </div>

          {/* Additional credit packs */}
          <CreditPacks />

        </div>
      </Container>
    </section>
  );
}
