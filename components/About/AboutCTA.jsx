"use client";

import { useId, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function AboutCTA({
  imageSrc = "/testi2.webp",
  href = "/contact",
  buttonText = "Get a Quote",
}) {
  const sectionRef = useRef(null);
  const headingId = useId();

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        });

        /* ================= HEADING ANIMATION ================= */

        tl.from(".about-cta-line", {
          yPercent: 110,
          duration: 0.9,
          stagger: 0.12,
          ease: "power4.out",
        })

          /* Description animation */

          .from(
            ".about-cta-copy",
            {
              y: 16,
              autoAlpha: 0,
              duration: 0.65,
            },
            "-=0.45"
          )

          /* Button animation */

          .from(
            ".about-cta-button",
            {
              y: 16,
              autoAlpha: 0,
              duration: 0.55,
            },
            "-=0.35"
          )

          /* Product bags rising from bottom */

          .from(
            ".about-cta-image",
            {
              yPercent: 24,
              autoAlpha: 0,
              duration: 1.05,
              ease: "power3.out",
            },
            0.15
          );
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="bg-[#F7F4EF] px-4 py-10 sm:px-8 sm:py-14"
    >
      <div className="relative isolate mx-auto grid max-w-[1440px] items-stretch overflow-hidden rounded-[20px] bg-[#302820] text-[#F7F4EF] lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)]">

        {/* ================= BACKGROUND GRID ================= */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-80"
          style={{
            backgroundImage: `
              linear-gradient(
                to right,
                rgba(247,244,239,0.055) 1px,
                transparent 1px
              ),
              linear-gradient(
                to bottom,
                rgba(247,244,239,0.055) 1px,
                transparent 1px
              )
            `,
            backgroundSize: "76px 76px",
          }}
        />

        {/* ================= LEFT CONTENT ================= */}

        <div className="relative z-10 flex flex-col items-start justify-center px-6 pb-8 pt-10 sm:px-10 sm:pb-10 sm:pt-12 lg:py-10 lg:pl-10 lg:pr-2 xl:py-12 xl:pl-14">

          {/* Heading */}

          <h2
            id={headingId}
            className="text-[clamp(31px,3.55vw,58px)] font-bold leading-[1.1] tracking-[-0.045em]"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="about-cta-line block">
                Need the right materials
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.08em]">
              <span className="about-cta-line block text-[#D4B77D]">
                for your business?
              </span>
            </span>
          </h2>

          {/* Description */}

          <p className="about-cta-copy mt-4 max-w-[540px] text-[15px] leading-[1.7] text-[#EDE5D8] sm:text-[17px]">
            Share your requirements and let us help you find
            suitable industrial chemicals.
          </p>

          {/* CTA Button */}

          <Link
            href={href}
            className="about-cta-button group mt-7 inline-flex items-center justify-center gap-4 rounded-full bg-[#D4B77D] px-7 py-3.5 text-sm font-bold text-[#302820] transition-colors duration-300 hover:bg-[#E5CB98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B77D] sm:px-8 sm:py-4 sm:text-[15px]"
          >
            {buttonText}

            <ArrowRight
              size={20}
              aria-hidden="true"
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            />
          </Link>

        </div>

        {/* ================= RIGHT PRODUCT IMAGE ================= */}

        <div className="relative flex min-w-0 items-end justify-center px-2 pt-1 lg:justify-end lg:px-0 lg:pt-6">

          <div className="about-cta-image relative aspect-[1.9] w-full max-w-[600px] overflow-hidden lg:max-w-none">

            <Image
              unoptimized
              src={imageSrc}
              alt="KRONOS titanium dioxide and PANGANG R-298 rutile grade product bags"
              fill
              sizes="(max-width: 1023px) 94vw, 52vw"
              className="object-cover object-top"
            />

          </div>

        </div>

      </div>
    </section>
  );
}