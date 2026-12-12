import Link from "next/link";
import React from "react";
import Logo from "./Logo";

const footerColumns = [
  {
    title: "Buy gear",
    links: [
      { label: "Cameras", href: "#" },
      { label: "Lenses", href: "#" },
      { label: "Drones", href: "#" },
      { label: "Gimbals", href: "#" },
      { label: "Audio", href: "#" },
      { label: "Lighting", href: "#" },
    ],
  },
  {
    title: "Rent gear",
    links: [
      { label: "Cameras", href: "#" },
      { label: "Lenses", href: "#" },
      { label: "Drones", href: "#" },
      { label: "In London", href: "#" },
      { label: "In Copenhagen", href: "#" },
      { label: "In Berlin", href: "#" },
    ],
  },
  {
    title: "Buying guides",
    links: [
      { label: "Best Cameras", href: "#" },
      { label: "Best Drones", href: "#" },
      { label: "Best Gimbals", href: "#" },
      { label: "Best Ring Lights", href: "#" },
    ],
  },
  {
    title: "Reviews",
    links: [
      { label: "Sony A7S III Review", href: "#" },
      { label: "Sony FX3 Review", href: "#" },
      { label: "BMPCC 6K Pro Review", href: "#" },
      { label: "GoPro Hero 11 Review", href: "#" },
      { label: "Sony A7 III Review", href: "#" },
      { label: "Canon Rebel T7 Review", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Learn filmmaking", href: "#" },
      { label: "Learn photography", href: "#" },
      { label: "Templates", href: "#" },
      { label: "Creator lists", href: "#" },
      { label: "Masterclasses", href: "#" },
    ],
  },
];

const bottomLinks = [
  { label: "Privacy", href: "#" },
  { label: "About", href: "#" },
  { label: "Press", href: "#" },
  { label: "Sitemap", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Advertise on Wedio", href: "#" },
];

const Footer = () => {
  return (
    <footer className="relative w-full text-white">
      {/* Subtle convex top arch */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-8 w-full sm:h-12"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 48C480 0 960 0 1440 48H0Z"
            fill="#282729"
          />
        </svg>
      </div>

      {/* Main Footer Body */}
      <div className="bg-[#282729] pt-4 pb-12">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {/* Brand Wordmark */}
          <div className="mb-8">
            {/* <Link
              href="#"
              className="text-xl font-bold tracking-tight text-white"
            > */}
              <Logo
                showSubtitle={false}
                iconClassName="h-7 text-white"
                titleClassName="text-xl text-white"
              />
            {/* </Link> */}
          </div>

          {/* 5 Link Columns + Purple Subscribe Card */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-12">
            <div className="col-span-2 grid grid-cols-2 gap-8 sm:col-span-3 sm:grid-cols-3 md:grid-cols-5 lg:col-span-9">
              {footerColumns.map((column) => (
                <div key={column.title}>
                  <h3 className="mb-4 text-sm font-medium text-[#9B9A9D]">
                    {column.title}
                  </h3>
                  <ul className="space-y-3">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-sm text-[#E4E3E6] transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right Subscribe CTA Card */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-3">
              <Link
                href="#"
                className="flex min-h-[132px] w-full flex-col justify-center rounded-xl bg-[#5D29F4] px-7 py-6 transition-colors hover:bg-[#5120DF]"
              >
                <p className="text-base font-bold leading-snug text-white">
                  Want exclusive deals?
                </p>
                <span className="mt-0.5 text-sm font-normal text-white/95">
                  Subscribe
                </span>
              </Link>
            </div>
          </div>

          {/* Bottom Bar: Copyright, Legal Links, Social Icons, Global Selector */}
          <div className="mt-14 flex flex-col justify-between gap-6 text-xs text-[#9B9A9D] lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-y-2">
              <span className="pr-3">© Wedio 2018-2026</span>

              {bottomLinks.map((item) => (
                <React.Fragment key={item.label}>
                  <span className="text-[#565558]">|</span>
                  <Link
                    href={item.href}
                    className="px-3 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </React.Fragment>
              ))}

              <span className="mr-3 text-[#565558]">|</span>

              {/* Social Icons */}
              <div className="flex items-center gap-3 text-[#C8C7CA]">
                {/* YouTube */}
                <Link
                  href="#"
                  aria-label="YouTube"
                  className="transition-colors hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <rect x="2.5" y="5" width="19" height="14" rx="3.5" />
                    <path
                      d="M10 9.25L15 12L10 14.75V9.25Z"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </Link>

                {/* Instagram */}
                <Link
                  href="#"
                  aria-label="Instagram"
                  className="transition-colors hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </Link>

                {/* Facebook */}
                <Link
                  href="#"
                  aria-label="Facebook"
                  className="transition-colors hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v3.5H8V21h3.5v-7.5h2.75L15 10h-3.5V7.5a1 1 0 0 1 1-1H15V3Z" />
                  </svg>
                </Link>

                {/* LinkedIn */}
                <Link
                  href="#"
                  aria-label="LinkedIn"
                  className="transition-colors hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <path d="M8 11v5M8 8v.01M12 16v-3a2 2 0 1 1 4 0v3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Global Pill */}
            <Link
              href="#"
              className="inline-flex w-fit items-center gap-2.5 rounded-full bg-[#4A494B] px-4 py-2 text-xs font-medium text-[#E4E3E6] transition-colors hover:bg-[#575659] hover:text-white"
            >
              <span>Global</span>
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <circle cx="12" cy="12" r="9" />
                <ellipse cx="12" cy="12" rx="4" ry="9" />
                <path d="M3.5 9h17M3.5 15h17" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;