"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Gauge,
  Fuel,
  Weight,
  ShieldCheck,
  Package,
} from "lucide-react";

// ============================================================================
// [DUMMY DATA START] — Replace with your MongoDB / API featured equipment fetch
// ============================================================================
interface FeaturedEquipmentItem {
  id: string;
  brand: string;
  model: string;
  dailyRate: number;
  weeklyRate: number;
  availability: "Available" | "Low Stock";
  imagePlaceholderLabel: string;
  specs: [
    { label: string; icon: React.ElementType },
    { label: string; icon: React.ElementType },
    { label: string; icon: React.ElementType },
    { label: string; icon: React.ElementType }
  ];
}

const DUMMY_FEATURED_EQUIPMENT: FeaturedEquipmentItem[] = [
  {
    id: "eq-01",
    brand: "Caterpillar",
    model: "308 CR Mini Excavator",
    dailyRate: 320,
    weeklyRate: 1850,
    availability: "Available",
    imagePlaceholderLabel: "Cutout Equipment Image",
    specs: [
      { label: "8.4 Tons", icon: Weight },
      { label: "52.4 kW", icon: Gauge },
      { label: "Diesel", icon: Fuel },
      { label: "Insured", icon: ShieldCheck },
    ],
  },
  {
    id: "eq-02",
    brand: "Sony",
    model: "FX6 Cinema Line Kit",
    dailyRate: 145,
    weeklyRate: 820,
    availability: "Available",
    imagePlaceholderLabel: "Cutout Equipment Image",
    specs: [
      { label: "Full-Frame", icon: Gauge },
      { label: "E-Mount", icon: Package },
      { label: "4K 120p", icon: Weight },
      { label: "Insured", icon: ShieldCheck },
    ],
  },
  {
    id: "eq-03",
    brand: "Genie",
    model: "GS-1932 Scissor Lift",
    dailyRate: 110,
    weeklyRate: 590,
    availability: "Low Stock",
    imagePlaceholderLabel: "Cutout Equipment Image",
    specs: [
      { label: "25 ft Lift", icon: Gauge },
      { label: "500 lbs", icon: Weight },
      { label: "Electric", icon: Fuel },
      { label: "Insured", icon: ShieldCheck },
    ],
  },
  {
    id: "eq-04",
    brand: "Honda",
    model: "EU7000iS Generator",
    dailyRate: 95,
    weeklyRate: 510,
    availability: "Available",
    imagePlaceholderLabel: "Cutout Equipment Image",
    specs: [
      { label: "7000W", icon: Gauge },
      { label: "58 dBA", icon: Weight },
      { label: "Petrol", icon: Fuel },
      { label: "Insured", icon: ShieldCheck },
    ],
  },
  {
    id: "eq-05",
    brand: "John Deere",
    model: "3025E Compact Tractor",
    dailyRate: 210,
    weeklyRate: 1200,
    availability: "Available",
    imagePlaceholderLabel: "Cutout Equipment Image",
    specs: [
      { label: "24.7 HP", icon: Gauge },
      { label: "4WD", icon: Weight },
      { label: "Diesel", icon: Fuel },
      { label: "Insured", icon: ShieldCheck },
    ],
  },
];
// ============================================================================
// [DUMMY DATA END]
// ============================================================================

export default function FeaturedEquipment() {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const [isPaused, setIsPaused] = useState(false);

  const loopedItems = [...DUMMY_FEATURED_EQUIPMENT, ...DUMMY_FEATURED_EQUIPMENT];

  useEffect(() => {
    let animationFrameId: number;
    const speed = 0.45; // Slow marquee speed (px per frame)

    const step = () => {
      const track = trackRef.current;
      if (track && !isPaused) {
        const halfWidth = track.scrollWidth / 2;
        offsetRef.current += speed;

        if (offsetRef.current >= halfWidth) {
          offsetRef.current -= halfWidth;
        }
        track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
      }
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const handleManualStep = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const cardStep = 344; // Card width (320px) + gap (24px)
    const halfWidth = track.scrollWidth / 2;

    if (direction === "next") {
      offsetRef.current += cardStep;
      if (offsetRef.current >= halfWidth) {
        offsetRef.current -= halfWidth;
      }
    } else {
      offsetRef.current -= cardStep;
      if (offsetRef.current < 0) {
        offsetRef.current += halfWidth;
      }
    }

    track.style.transition = "transform 400ms cubic-bezier(0.22, 1, 0.36, 1)";
    track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;

    setTimeout(() => {
      if (trackRef.current) {
        trackRef.current.style.transition = "none";
      }
    }, 410);
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header (Matches Why Choose Us centered heading & subtitle style) */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-primary uppercase">
            Top Rated Fleet
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Featured Equipment
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            *Rates shown for multi-day bookings · Real-time availability verified
          </p>
        </div>

        {/* Carousel Wrapper contained cleanly inside the container */}
        <div
          className="relative flex items-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left Control Button */}
          <button
            type="button"
            onClick={() => handleManualStep("prev")}
            aria-label="Previous equipment"
            className="absolute left-2 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-md backdrop-blur-sm transition hover:scale-105 hover:border-primary hover:text-primary"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Marquee Viewport with Left & Right Fade Shade */}
          <div className="w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div ref={trackRef} className="flex w-max gap-6 will-change-transform">
              {loopedItems.map((item, idx) => (
                <article
                  key={`${item.id}-${idx}`}
                  className="group flex w-[300px] shrink-0 cursor-pointer flex-col justify-between rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-md sm:w-[320px]"
                >
                  {/* Top Row: Price + Availability Pill */}
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      From{" "}
                      <span className="text-xl font-bold text-foreground">
                        ${item.dailyRate}
                      </span>{" "}
                      / day*
                    </p>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${item.availability === "Available"
                          ? "bg-primary/15 text-primary"
                          : "bg-amber-500/15 text-amber-500"
                        }`}
                    >
                      {item.availability}
                    </span>
                  </div>

                  {/* Center Blank / Dummy Cutout Image Area */}
                  <div className="my-7 flex h-36 w-full items-center justify-center rounded-xl border border-dashed border-border/80 bg-muted/40 transition-colors group-hover:border-primary/40">
                    <span className="text-xs font-medium tracking-wide text-muted-foreground">
                      {item.imagePlaceholderLabel}
                    </span>
                  </div>

                  {/* Two-Line Equipment Brand & Model Title */}
                  <div className="mb-6">
                    <p className="text-lg font-semibold leading-snug text-foreground">
                      {item.brand}
                    </p>
                    <h3 className="line-clamp-1 text-lg font-semibold leading-snug text-foreground/90">
                      {item.model}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Weekly rate: ${item.weeklyRate}/wk
                    </p>
                  </div>

                  {/* 4-Column Spec Footer */}
                  <div className="grid grid-cols-4 gap-2 border-t border-border/60 pt-4">
                    {item.specs.map((spec, specIdx) => {
                      const IconComponent = spec.icon;
                      return (
                        <div
                          key={specIdx}
                          className="flex flex-col items-center text-center"
                        >
                          <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:text-foreground">
                            <IconComponent className="h-4 w-4" />
                          </div>
                          <span className="line-clamp-1 text-[11px] font-medium text-muted-foreground">
                            {spec.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Control Button */}
          <button
            type="button"
            onClick={() => handleManualStep("next")}
            aria-label="Next equipment"
            className="absolute right-2 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-md backdrop-blur-sm transition hover:scale-105 hover:border-primary hover:text-primary"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}