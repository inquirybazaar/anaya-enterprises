"use client";

import { useId, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Roboto } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"] });

// Order matches the layout: the first item is the large featured card.
const CATEGORIES = [
  { title: "Titanium Dioxide", description: "High-performance TiO₂ for paints, plastics, inks and more.", image: "/categories/titanium.png", href: "/products?category=titanium-dioxide" },
  { title: "Wax", description: "Premium waxes for coatings, printing, packaging and PVC.", image: "/categories/wax.png", href: "/products?category=wax" },
  { title: "Optical Brightener", description: "Optical brighteners for plastics, textiles, paper and detergents.", image: "/categories/ob.png", href: "/products?category=ob" },
  { title: "Calcium", description: "Calcium carbonate for fillers, coatings, plastics and paper.", image: "/categories/calcium.png", href: "/products?category=calcium" },
  { title: "Aluminium Powder", description: "Metallic powder for specialist coatings and industrial applications.", image: "/categories/aluminium-powder.png", href: "/products?category=aluminium-powder" },
  { title: "Barium", description: "Barium sulphate for industrial coatings, plastics and fillers.", image: "/categories/barium.png", href: "/products?category=barium" },
  { title: "Lithopone", description: "A versatile white pigment for paints, plastics, rubber and inks.", image: "/categories/lithopone.png", href: "/products?category=lithopone" },
];

function CategoryCard({ category, number, featured }) {
  const { title, description, image, href } = category;

  return (
    <Link
      href={href}
      className={`pc-reveal group relative isolate flex overflow-hidden border-2 border-white bg-gradient-to-br from-white via-[#f6faff] to-[#e3f0fd] shadow-[0_8px_24px_-10px_rgba(20,80,160,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a4fc4] ${featured
          ? "min-h-[220px] rounded-[28px] p-6 md:col-span-2 md:min-h-[520px] md:rounded-[32px] md:p-7 xl:col-span-1 xl:row-span-3 xl:min-h-0 xl:rounded-[2cqw] xl:p-[2.1cqw]"
          : "min-h-[220px] rounded-[28px] p-6 xl:min-h-[12cqw] xl:rounded-[1.8cqw] xl:px-[1.9cqw] xl:py-[1.2cqw]"
        }`}
    >
      {/* Blue curved backdrop */}
      <div
        aria-hidden="true"
        className={`absolute -z-10 ${featured
            ? "-right-[14%] top-0 h-[150%] w-[52%] rounded-l-[50%] bg-gradient-to-b from-[#dcecfc] to-[#f4f9fe] md:-right-[35%] md:top-[22%] md:h-[80%] md:w-[140%] md:-rotate-[28deg] md:rounded-[50%] md:bg-gradient-to-br md:from-[#9bc7f7] md:via-[#d2e7fc] md:to-[#f5faff]"
            : "-right-[14%] top-0 h-[150%] w-[52%] rounded-l-[50%] bg-gradient-to-b from-[#b9d9fa] to-[#e6f2fe]"
          }`}
      />

      <div className={`relative z-10 flex flex-col items-start ${featured ? "max-w-[60%] md:max-w-[80%] xl:max-w-[62%]" : "max-w-[60%]"}`}>
        <span aria-hidden="true" className="flex items-center gap-3 xl:gap-[0.9cqw]">
          <span className={`rounded-full bg-gradient-to-r from-[#0a3d91] to-[#0a5bc8] font-bold text-white ${featured ? "px-3.5 py-0.5 text-[14px] md:px-5 md:py-1.5 md:text-[18px] xl:px-[1.2cqw] xl:py-[0.3cqw] xl:text-[1.15cqw]" : "px-3.5 py-0.5 text-[14px] xl:px-[0.85cqw] xl:py-[0.1cqw] xl:text-[0.9cqw]"}`}>
            {number}
          </span>
          <span className="h-[3px] w-8 rounded-full bg-[#0a4fc4] xl:w-[2cqw]" />
        </span>

        <h3 className={`font-bold leading-[1.1] tracking-[-0.02em] text-[#06184a] ${featured ? "mt-2 text-[26px] md:mt-5 md:text-[64px] xl:mt-[1.6cqw] xl:text-[4.2cqw]" : "mt-2 text-[26px] xl:mt-[0.6cqw] xl:text-[1.85cqw]"}`}>
          {title}
        </h3>
        <p className={`text-[#24365f] ${featured ? "mt-2 text-[14px] leading-[1.35] md:mt-4 md:max-w-[320px] md:text-[18px] md:leading-[1.4] xl:mt-[1.2cqw] xl:max-w-none xl:text-[1.3cqw]" : "mt-2 text-[14px] leading-[1.35] xl:mt-[0.4cqw] xl:text-[0.98cqw]"}`}>
          {description}
        </p>

        <span className={`flex items-center gap-3 font-bold text-[#06184a] ${featured ? "mt-4 text-[14px] md:mt-7 md:text-[17px] xl:mt-[2.2cqw] xl:gap-[1.1cqw] xl:text-[1.15cqw]" : "mt-4 text-[14px] xl:mt-[0.8cqw] xl:gap-[0.9cqw] xl:text-[0.93cqw]"}`}>
          <span className={`flex shrink-0 items-center justify-center rounded-full bg-gold text-white transition-transform motion-safe:group-hover:translate-x-1 ${featured ? "h-9 w-9 md:h-12 md:w-12 xl:h-[2.9cqw] xl:w-[2.9cqw]" : "h-9 w-9 xl:h-[2.2cqw] xl:w-[2.2cqw]"}`}>
            <ArrowRight aria-hidden="true" className="h-1/2 w-1/2" />
          </span>
          Explore {title}
        </span>
      </div>

      {/* Podium under the featured bag */}
      {featured && (
        <div aria-hidden="true" className="absolute -right-[4%] bottom-0 hidden h-[14%] w-[76%] md:block">
          <div className="absolute inset-x-0 bottom-0 top-[30%] bg-gradient-to-r from-[#d5e6f8] via-white to-[#c4dbf4]" />
          <div className="absolute inset-x-0 top-0 h-[60%] rounded-[50%] bg-white shadow-[0_3px_8px_rgba(20,80,160,0.15)]" />
        </div>
      )}

      <div
        className={`pointer-events-none absolute ${featured
            ? "bottom-[5%] right-[3%] h-[88%] w-[34%] md:bottom-[8%] md:h-[48%] md:w-[62%] xl:h-[56%]"
            : "bottom-[5%] right-[3%] h-[88%] w-[34%]"
          }`}
      >
        <Image
          unoptimized
          fill
          src={image}
          alt={`${title} product packaging`}
          className="object-contain object-bottom drop-shadow-[0_8px_8px_rgba(6,24,74,0.2)] transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
    </Link>
  );
}

export default function ProductCategories({ headerImage = "/industry.png" }) {
  const sectionRef = useRef(null);
  const headingId = useId();

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(".pc-reveal", {
          autoAlpha: 0,
          y: 24,
          duration: 0.7,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
        });
      },
      sectionRef
    );
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`${roboto.className} overflow-hidden bg-gradient-to-b from-white to-[#eaf4fe] py-6 lg:py-16`}
    >
      <div className="w-full [container-type:inline-size]">
        <header className="relative px-5 pb-8 pt-0 sm:px-8 lg:pt-10 xl:h-[13.7cqw] xl:px-[3.9cqw] xl:pb-0 xl:pt-[1.8cqw]">
          <div
            aria-hidden="true"
            className="absolute -top-16 bottom-0 right-0 hidden w-[48.5%] [mask-image:linear-gradient(to_right,transparent,black_18%)] lg:block"
          >
            <Image unoptimized fill src={headerImage} alt="" className="object-cover object-right-top" />
          </div>

          <div className="pc-reveal relative lg:max-w-[55%]">
            <div className="flex items-center gap-4 xl:gap-[1cqw]">
              <span aria-hidden="true" className="h-[3px] w-12 rounded-full bg-[#0a4fc4] xl:w-[2.8cqw]" />
              <span className="text-[14px] font-bold uppercase tracking-[0.04em] text-[#06184a] xl:text-[1.05cqw]">
                Explore by category
              </span>
            </div>
            <h2 id={headingId} className="mt-3 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#06184a] sm:text-[46px] xl:mt-[0.6cqw] xl:text-[3cqw]">
              Find the right materials{" "}
              <span className="block text-gold">for every application</span>
            </h2>
            <p className="mt-3 text-[15px] text-[#24365f] sm:text-[17px] xl:mt-[0.6cqw] xl:text-[1.2cqw]">
              Discover our key product categories for diverse industrial and manufacturing needs.
            </p>
          </div>
        </header>

        <div className="grid gap-4 px-5 pb-0 sm:px-8 md:grid-cols-2 lg:pb-10 xl:grid-cols-[515fr_512fr_520fr] xl:grid-rows-3 xl:gap-x-[1.3cqw] xl:gap-y-[1.1cqw] xl:pb-[3cqw] xl:pl-[2.7cqw] xl:pr-[2.1cqw] xl:pt-[0.7cqw]">
          {CATEGORIES.map((category, index) => (
            <CategoryCard
              key={category.title}
              category={category}
              number={String(index + 1).padStart(2, "0")}
              featured={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}