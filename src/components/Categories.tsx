"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import {
  Camera,
  CarFront,
  HardHat,
  LucideIcon,
  Music,
  Tractor,
  Wrench,
} from "lucide-react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CategoryItem {
  id: string;
  name: string;
  count: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const categories: CategoryItem[] = [
  {
    id: "construction",
    name: "Heavy Machinery",
    count: "140+ Units",
    description: "Excavators, loaders, cranes, and concrete mixers for job sites.",
    href: "/equipment?category=construction",
    icon: HardHat,
  },
  {
    id: "cinema",
    name: "Camera & Cinema",
    count: "210+ Kits",
    description: "4K cinema bodies, prime lenses, gimbals, and studio lighting.",
    href: "/equipment?category=cinema",
    icon: Camera,
  },
  {
    id: "power-tools",
    name: "Industrial Power Tools",
    count: "185+ Tools",
    description: "Rotary drills, generators, welding rigs, and air compressors.",
    href: "/equipment?category=power-tools",
    icon: Wrench,
  },
  {
    id: "vehicles",
    name: "Commercial Vehicles",
    count: "65+ Fleet",
    description: "Cargo vans, pickup trucks, flatbed trailers, and utility haulers.",
    href: "/equipment?category=vehicles",
    icon: CarFront,
  },
  {
    id: "agriculture",
    name: "Agri & Landscaping",
    count: "90+ Machines",
    description: "Compact tractors, tillers, harvesters, and turf equipment.",
    href: "/equipment?category=agriculture",
    icon: Tractor,
  },
  {
    id: "events",
    name: "Event & Audio Gear",
    count: "120+ Setups",
    description: "PA sound systems, truss lighting, stages, and LED screens.",
    href: "/equipment?category=events",
    icon: Music,
  },
];

// Duplicated so Embla always has enough off-screen buffer slides for seamless infinite loop
const loopedCategories = [...categories, ...categories];

const Categories = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <section className="w-full overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="inline-block text-xs font-bold tracking-wider text-primary uppercase">
            Browse by Category
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Equipment for Every Project
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            From heavy earthmoving rigs to cinema production kits—explore
            verified rentals ready to book.
          </p>
        </div>
      </div>

      {/* Auto-Flowing Center-Pop Carousel */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Carousel
          setApi={setApi}
          opts={{
            align: "center",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 2500,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="-ml-4 items-center py-6">
            {loopedCategories.map((category, index) => {
              const Icon = category.icon;
              const isCenter = index === selectedIndex;

              return (
                <CarouselItem
                  key={`${category.id}-${index}`}
                  className="basis-[72%] pl-4 sm:basis-[44%] md:basis-[32%] lg:basis-[24%]"
                >
                  <Link href={category.href} className="block focus:outline-none">
                    <Card
                      className={cn(
                        "transform-gpu rounded-2xl border-border bg-card text-center shadow-none backface-hidden transition-[transform,opacity,border-color,box-shadow] duration-500 ease-out",
                        isCenter
                          ? "z-10 scale-105 border-primary/50 shadow-lg"
                          : "scale-95 opacity-75 hover:opacity-100"
                      )}
                    >
                      <CardHeader className="flex flex-col items-center px-5 py-7">
                        {/* Centered Circular Icon */}
                        <div
                          className={cn(
                            "mb-4 flex size-14 items-center justify-center rounded-full",
                            isCenter
                              ? "bg-primary text-primary-foreground shadow-sm"
                              : "bg-primary/10 text-primary"
                          )}
                        >
                          <Icon
                            className="size-6"
                            strokeWidth={2}
                            shapeRendering="geometricPrecision"
                          />
                        </div>

                        <CardTitle className="text-base font-bold tracking-tight text-card-foreground sm:text-lg">
                          {category.name}
                        </CardTitle>

                        <span className="mt-1 text-xs font-semibold text-primary">
                          {category.count}
                        </span>

                        <CardDescription className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          {category.description}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default Categories;