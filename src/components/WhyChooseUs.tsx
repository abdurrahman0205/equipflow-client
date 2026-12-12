import React from "react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const features: FeatureItem[] = [
  {
    title: "Inspected & Verified Gear",
    description:
      "Every machine, camera, and tool undergoes multi-point safety and performance checks before listing—so your gear arrives ready to work.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="size-10"
        aria-hidden="true"
      >
        <rect
          x="8"
          y="11"
          width="22"
          height="22"
          rx="4"
          transform="rotate(-8 8 11)"
          className="fill-background stroke-foreground"
          strokeWidth="2.2"
        />
        <rect
          x="17"
          y="15"
          width="22"
          height="22"
          rx="4"
          transform="rotate(6 17 15)"
          className="fill-card stroke-foreground"
          strokeWidth="2.2"
        />
        <circle
          cx="27.5"
          cy="26"
          r="5"
          className="fill-primary/25 stroke-primary"
          strokeWidth="2.2"
        />
        <path
          d="M25.5 26L27 27.5L30 24.5"
          className="stroke-primary"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Flexible Daily to Monthly Plans",
    description:
      "Book by the day, week, or month with transparent pricing, instant availability checks, and zero hidden deposit surprises.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="size-10"
        aria-hidden="true"
      >
        <path
          d="M12 13V17M10 15H14M36 31V35M34 33H38"
          className="stroke-primary"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="35" cy="14" r="1.5" className="fill-foreground" />
        <circle cx="13" cy="34" r="1.5" className="fill-foreground" />
        <rect
          x="13"
          y="14"
          width="22"
          height="20"
          rx="4"
          className="fill-primary/20 stroke-foreground"
          strokeWidth="2.2"
        />
        <path
          d="M13 20H35M19 11V16M29 11V16"
          className="stroke-foreground"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M20 26.5L22.8 29L28.5 23.5"
          className="stroke-primary"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "24/7 Jobsite & Rental Support",
    description:
      "Round-the-clock technical assistance, fast replacement swaps, and built-in rental protection keep your project on schedule.",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="size-10"
        aria-hidden="true"
      >
        <path
          d="M24 8V10.5M24 37.5V40M8 24H10.5M37.5 24H40M12.7 12.7L14.5 14.5M33.5 33.5L35.3 35.3M35.3 12.7L33.5 14.5M14.5 33.5L12.7 35.3"
          className="stroke-primary"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 12L34 16.2V23.8C34 30.1 29.7 35.6 24 37.2C18.3 35.6 14 30.1 14 23.8V16.2L24 12Z"
          className="fill-primary/20 stroke-foreground"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M19.8 24.3L22.7 27.2L28.5 21.4"
          className="stroke-primary"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const WhyChooseUs = () => {
  return (
    <section className="w-full py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 max-w-2xl">
          <span className="inline-block text-xs font-bold tracking-wider text-primary uppercase">
            Built for Reliability
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Why choose EquipFlow
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Everything you need to source, schedule, and manage professional
            equipment without project delays.
          </p>
        </div>

        {/* Individual Shadcn Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((item) => (
            <Card
              key={item.title}
              className="group rounded-2xl border-border bg-card shadow-none transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <CardHeader className="p-7">
                {/* Circular Soft Tinted Backdrop + Duotone Spot Icon */}
                <div className="mb-5 inline-flex size-16 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/15">
                  {item.icon}
                </div>

                <CardTitle className="text-lg font-bold tracking-tight text-card-foreground sm:text-xl">
                  {item.title}
                </CardTitle>

                <CardDescription className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;