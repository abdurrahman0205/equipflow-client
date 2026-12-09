"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Logo from "@/assets/image/logo.svg";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "All Equipment", href: "#" },
    { label: "About us", href: "#" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
          ? "border-b border-neutral-200/80 bg-white/85 py-2.5 backdrop-blur-md dark:border-neutral-800/80 dark:bg-neutral-950/85"
          : "bg-white py-3.5 dark:bg-neutral-950"
        }`}
    >
      <div className="mx-auto max-w-5xl px-5">
        <div className="flex items-center justify-between">
          {/* Left: Logo + Nav Links */}
          <div className="flex items-center gap-10">
            <Link href="#" className="group flex items-center gap-2.5">
              <Image
                src={Logo}
                width={44}
                height={24}
                alt="EquipFlow Logo"
                className="h-7 w-auto transition-transform duration-200 group-hover:scale-105 dark:brightness-0 dark:invert"
              />
              <div className="leading-tight">
                <p className="text-base font-extrabold tracking-tight text-neutral-900 dark:text-white">
                  Equip<span className="text-[#0066FF]">Flow</span>
                </p>
                <p className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                  Rent your need
                </p>
              </div>
            </Link>

            <nav aria-label="Main Navigation" className="hidden md:block">
              <ul className="flex items-center gap-6">
                {navLinks.map((navMenu) => (
                  <li key={navMenu.label}>
                    <Link
                      href={navMenu.href}
                      className="text-sm font-medium text-neutral-700 transition-colors hover:text-[#0066FF] dark:text-neutral-300 dark:hover:text-white"
                    >
                      {navMenu.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Right: Auth Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="#"
              className="rounded-md px-3 py-1.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
            >
              Sign in
            </Link>
            <Link
              href="#"
              className="rounded-md bg-[#0066FF] px-4 py-1.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0052CC]"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;