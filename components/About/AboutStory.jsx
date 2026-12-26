"use client";

import { useId, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutStory({

}) {
  const sectionRef = useRef(null);
  const headingId = useId();

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        // Intro text reveal
        const intro = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: ".about-intro",
            start: "top 85%",
            once: true,
          },
        });

        intro
          .from(".about-intro-label", {
            y: 12,
            autoAlpha: 0,
            duration: 0.5,
          })
          .from(
            ".about-intro-line",
            {
              yPercent: 110,
              duration: 0.85,
              stagger: 0.12,
              ease: "power4.out",
            },
            "-=0.25"
          )
          .from(
            ".about-intro-description",
            { y: 20, autoAlpha: 0, duration: 0.7 },
            "-=0.5"
          );

        // Gallery image reveal
        gsap.fromTo(
          ".about-gallery-image",
          { clipPath: "inset(0% 0% 100% 0% round 16px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            duration: 1.05,
            stagger: 0.12,
            ease: "power3.inOut",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: ".about-gallery",
              start: "top 90%",
              once: true,
            },
          }
        );

        // Our Story reveal
        gsap.from(".about-story-heading, .about-story-paragraph", {
          y: 25,
          autoAlpha: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-story-content",
            start: "top 88%",
            once: true,
          },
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
      className="overflow-hidden bg-[#F7F4EF] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-[4%]">
        {/* INTRODUCTION */}
        <div className="about-intro grid items-center gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="about-intro-label mb-4 text-xs font-bold uppercase tracking-[0.21em] text-[#927342] sm:text-sm">
              Aanya Enterprises
            </p>

            <h2
              id={headingId}
              className="text-[clamp(34px,4.7vw,69px)] font-bold leading-[1.08] tracking-[-0.055em] text-[#302820]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="about-intro-line block">
                  Connecting industries
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span className="about-intro-line block text-[#9B804D]">
                  with the right materials.
                </span>
              </span>
            </h2>
          </div>

          <p className="about-intro-description max-w-[550px] text-[15px] leading-[1.75] text-[#655B50] sm:text-[18px] lg:pt-8 xl:text-[20px]">
            We supply titanium dioxide and industrial chemicals for a wide range
            of manufacturing applications.
          </p>
        </div>

        {/* ASYMMETRIC IMAGE GALLERY */}
        <div className="about-gallery mt-8 grid gap-4 sm:mt-10 sm:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:mt-12 lg:gap-5">
          <div className="about-gallery-image group relative h-[245px] overflow-hidden rounded-[16px] bg-[#EDE5D8] sm:h-[300px] lg:h-[375px] xl:h-[410px]">
            <Image
              src="/aboutleft.webp"
              unoptimized
              alt="Industrial chemical sacks arranged on warehouse pallets"
              fill
              sizes="(max-width: 639px) 94vw, 60vw"
              className="object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
            />
          </div>

          <div className="about-gallery-image group relative h-[245px] overflow-hidden rounded-[16px] bg-[#EDE5D8] sm:h-[300px] lg:h-[375px] xl:h-[410px]">
            <Image
            src="/aboutright.webp"
              unoptimized
              alt="Gloved hands inspecting a sample of white industrial chemical powder"
              fill
              sizes="(max-width: 639px) 94vw, 35vw"
              className="object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* OUR STORY */}
        <div className="about-story-content mt-10 grid items-start gap-6 sm:mt-14 lg:mt-16 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-12">
          <h3 className="about-story-heading text-[clamp(34px,4.5vw,62px)] font-bold leading-[1.12] tracking-[-0.05em] text-[#302820]">
            Our Story
          </h3>

          <div className="max-w-[840px] space-y-5 text-[15px] leading-[1.8] text-[#655B50] sm:text-[17px] xl:text-[18px]">
            <p className="about-story-paragraph">
              Aanya Enterprises focuses on the supply and import of industrial
              chemicals, including titanium dioxide, lithopone, optical
              brighteners, waxes and calcium carbonate.
            </p>
            <p className="about-story-paragraph">
              Our approach begins with understanding each customer&apos;s
              application and material requirements, then coordinating sourcing
              and supply.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
