import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  iconClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  showSubtitle?: boolean;
  href?: string;
}

const Logo = ({
  className,
  iconClassName,
  titleClassName,
  subtitleClassName,
  showSubtitle = true,
  href = "/",
}: LogoProps) => {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 140"
        fill="none"
        className={cn("h-8 w-auto shrink-0 text-foreground", iconClassName)}
        aria-label="EquipFlow Logo"
      >
        <polygon
          fill="currentColor"
          points="56,16 124,16 154,68 140,92 68,92 81,70 123,70 110,40 70,40 44,82 70,104 124,104 111,126 56,126 16,82"
        />
        <polygon
          style={{ fill: "var(--primary)" }}
          points="146,40 168,40 186,68 136,126 126,126 164,68"
        />
        <polygon
          fill="currentColor"
          points="142,16 244,16 230,40 156,40"
        />
        <polygon
          fill="currentColor"
          points="186,68 222,68 208,92 174,92 152,126 130,126"
        />
      </svg>

      <div className="leading-tight">
        <p
          className={cn(
            "text-base font-extrabold tracking-tight text-foreground",
            titleClassName
          )}
        >
          Equip<span className="text-primary">Flow</span>
        </p>
        {showSubtitle && (
          <p
            className={cn(
              "text-[11px] font-medium tracking-wide text-muted-foreground",
              subtitleClassName
            )}
          >
            Pro Gear on Demand
          </p>
        )}
      </div>
    </Link>
  );
};

export default Logo;