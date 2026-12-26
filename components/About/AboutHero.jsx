"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

export default function AboutHero({
  title = "About Us",
  description = "Supplying high-quality industrial chemicals and essential raw materials to diverse industries, reliable supply, and long-term business partnerships.",
  imageSrc = "/abouthero.webp",
  imageAlt = "Close-up of titanium dioxide powder on a blue surface",
}) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        tl.from(".about-hero-breadcrumb", {
          y: 12,
          autoAlpha: 0,
          duration: 0.45,
        })
          .from(
            ".about-hero-title",
            {
              yPercent: 110,
              duration: 0.9,
              ease: "power4.out",
            },
            "-=0.2"
          )
          .from(
            ".about-hero-line",
            {
              scaleX: 0,
              transformOrigin: "left",
              duration: 0.55,
            },
            "-=0.45"
          )
          .from(
            ".about-hero-description",
            {
              y: 18,
              autoAlpha: 0,
              duration: 0.65,
            },
            "-=0.45"
          )
          .fromTo(
            ".about-hero-frame",
            {
              clipPath: "inset(0% 0% 100% 0% round 24px)",
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 24px)",
              duration: 1.1,
              ease: "power3.inOut",
              clearProps: "clipPath",
            },
            "-=0.4"
          )
          .from(
            ".about-hero-image",
            {
              scale: 1.06,
              duration: 1.3,
              ease: "power3.out",
            },
            "-=1.05"
          );
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="About Aanya Enterprises"
      className="overflow-hidden bg-[#F7F4EF] px-5 pb-8 pt-9 sm:px-8 sm:pb-12 sm:pt-29 lg:px-[4%] lg:pb-14"
    >
      <div className="mx-auto max-w-[1600px]">

        {/* ================= BREADCRUMB ================= */}

        <nav
          aria-label="Breadcrumb"
          className="about-hero-breadcrumb flex flex-wrap items-center gap-2 text-sm font-medium text-[#655B50]"
        >
          <Link
            href="/"
            className="text-[#927342] underline-offset-4 transition-colors hover:text-[#302820] hover:underline"
          >
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <span aria-current="page">
            About Us
          </span>
        </nav>

        {/* ================= HERO CONTENT ================= */}

        <div className="mt-5 flex flex-col gap-4 md:mt-2 lg:flex-row lg:items-center lg:justify-between lg:gap-12">

          {/* Left heading */}

          <div className="shrink-0">

            <div className=" pb-2">
              <h1 className=" text-[clamp(44px,6vw,72px)] font-bold leading-[1.06] tracking-[-0.055em] text-[#302820]">
                {title}
              </h1>
            </div>

            <div
              aria-hidden="true"
              className="about-hero-line mt-0 h-1 w-20 bg-[#B89B65] sm:w-28"
            />

          </div>

          {/* Right description */}

          <p className="about-hero-description max-w-[690px] text-[15px] leading-6 text-[#655B50] sm:text-[18px] lg:max-w-[690px] lg:pb-4 lg:text-right">
            {description}
          </p>

        </div>

        {/* ================= HERO IMAGE ================= */}

        <div className="about-hero-frame relative mt-7 aspect-[16/9] overflow-hidden rounded-[24px] bg-[#EDE5D8] sm:mt-5 sm:aspect-[3/1] lg:aspect-[3.6/1]">

          <Image
            src={imageSrc}
            alt={imageAlt}
            unoptimized
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 767px) 95vw, 92vw"
            className="about-hero-image object-cover object-center"
          />

        </div>

      </div>
    </section>
  );
}