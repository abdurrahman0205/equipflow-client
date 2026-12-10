import Image from "next/image";
import Link from "next/link";
import React from "react";
import Logo from "@/assets/image/logo.svg";
import ThemeChange from "./ThemeChange";

const Navbar = () => {
  const navLinks = [
    { label: "Home", href: "#" },
    { label: "All Equipment", href: "#" },
    { label: "About us", href: "#" },
  ];

  return (
    <header className="navbar-scroll-blend fixed top-0 right-0 left-0 z-50 w-full border-b border-transparent bg-gradient-to-b from-black/65 to-transparent py-4 text-white">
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
                className="h-7 w-auto brightness-0 invert transition-transform duration-200 group-hover:scale-105"
              />
              <div className="leading-tight">
                <p className="text-base font-extrabold tracking-tight text-white">
                  Equip<span className="text-[#0066FF]">Flow</span>
                </p>
                <p className="text-[11px] font-medium text-neutral-300">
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
                      className="text-sm font-medium text-neutral-200 transition-colors hover:text-white"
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
            <ThemeChange />
            <Link
              href="sign-in"
              className="rounded-md px-3 py-1.5 text-sm font-medium text-neutral-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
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