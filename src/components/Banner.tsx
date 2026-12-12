import Link from "next/link";
import React from "react";

const highlights = [
  { value: "500+", label: "Heavy Machines Ready" },
  { value: "Same-Day", label: "Jobsite Delivery" },
  { value: "24/7", label: "On-Site Field Support" },
];

const Banner = () => {
  return (
    <section className="relative flex min-h-[108vh] w-full flex-col justify-between overflow-hidden bg-[#141416] text-white">
      {/* Background Equipment Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=2000&q=80')",
        }}
        aria-hidden="true"
      />

      {/* Top Navbar Zone: Keeps navbar area dark & clean while blending smoothly into the hero image */}
      <div
        className="pointer-events-none absolute top-0 right-0 left-0 z-10 h-32 bg-gradient-to-b from-[#141416] via-[#141416]/90 to-transparent"
        aria-hidden="true"
      />

      {/* Soft Radial Vignette for Text Contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,20,22,0.25)_0%,rgba(20,20,22,0.82)_100%)]"
        aria-hidden="true"
      />

      {/* Main Centered Content */}
      <div className="relative z-10 mx-auto flex flex-1 max-w-4xl flex-col items-center justify-center px-6 pt-28 pb-36 text-center">
        <span className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-neutral-200 uppercase backdrop-blur-xs">
          Industrial &amp; Construction Rentals
        </span>

        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[64px] lg:leading-[1.1]">
          Rent the Right Equipment. <br className="hidden sm:block" />
          Build Without Delay.
        </h1>

        <p className="mt-5 max-w-2xl text-base font-normal text-neutral-300 sm:text-xl">
          Reliable excavators, loaders, lifts, and power tools inspected and
          ready for your next jobsite—flexible daily, weekly, or monthly plans.
        </p>

        {/* Primary Action Button */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#"
            className="inline-flex items-center justify-center rounded-full px-9 py-4 text-sm font-bold tracking-wide shadow-lg transition-all duration-200 hover:scale-[1.02] bg-primary text-primary-foreground hover:bg-primary/90"
          >
            All Equipment
          </Link>
        </div>

        {/* Meaningful Key Highlights */}
        <div className="mt-14 grid w-full max-w-2xl grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-7">
          {highlights.map((item) => (
            <div key={item.label} className="px-3 text-center">
              <p className="text-xl font-extrabold text-white sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-medium text-neutral-400 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Curved Cutout (Visible when scrolling down) */}
      <div
        className="pointer-events-none absolute right-0 -bottom-px left-0 z-10 w-full overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-16 w-full sm:h-24 md:h-28"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0Q720 130 1440 0V120H0V0Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
};

export default Banner;