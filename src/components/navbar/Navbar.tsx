import Image from "next/image";
import Link from "next/link";
import React from "react";
// import Logo from "@/assets/image/logo.svg";
import ThemeChange from "./ThemeChange";
import Logo from "../Logo";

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
            {/* <Link href="#" className="group flex items-center gap-2.5"> */}
              {/* <Image
                src={Logo}
                width={44}
                height={24}
                alt="EquipFlow Logo"
                className="h-7 w-auto brightness-0 invert transition-transform duration-200 group-hover:scale-105"
              /> */}
              <Logo
                iconClassName="text-white"
                titleClassName="text-white"
                subtitleClassName="text-neutral-300"
              />
              {/* <div className="leading-tight">
                <p className="text-base font-extrabold tracking-tight text-white">
                  Equip<span className="text-primary">Flow</span>
                </p>
                <p className="text-[11px] font-medium tracking-wide text-neutral-300">
                  Pro Gear on Demand
                </p>
              </div> */}
            {/* </Link> */}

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
              className="rounded-md px-4 py-1.5 text-sm font-semibold shadow-xs transition-colors bg-primary text-primary-foreground hover:bg-primary/90"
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