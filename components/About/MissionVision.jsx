"use client";

import { useId, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MissionVision({
  missionImage = "/aboutright.webp",
  visionImage = "/aboutleft.webp",
}) {
  const sectionRef = useRef(null);
  const headingId = useId();

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const section = sectionRef.current;

        /* ================= HEADING ANIMATION ================= */

        const intro = gsap.timeline({
          scrollTrigger: {
            trigger: section.querySelector(".mv-heading"),
            start: "top 88%",
            once: true,
          },
        });

        intro
          .from(".mv-title-line", {
            yPercent: 105,
            duration: 0.85,
            stagger: 0.12,
            ease: "power4.out",
          })
          .from(
            ".mv-gold-line",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.6,
              ease: "power3.out",
            },
            "-=0.35"
          );

        /* ================= ROW ANIMATIONS ================= */

        section.querySelectorAll(".mv-row").forEach((row) => {
          const band = row.querySelector(".mv-band");
          const circle = row.querySelector(".mv-circle");
          const photo = row.querySelector(".mv-photo");
          const text = row.querySelectorAll(".mv-text");

          const tl = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
            scrollTrigger: {
              trigger: circle,
              start: "top 88%",
              once: true,
            },
          });

          /* Background panel reveal */

          tl.from(
            band,
            {
              scaleX: 0,
              transformOrigin:
                row.dataset.direction === "right"
                  ? "left center"
                  : "right center",
              duration: 1,
            },
            0
          )

            /* Circular image reveal */

            .from(
              circle,
              {
                scale: 0.82,
                autoAlpha: 0,
                duration: 0.85,
                ease: "power3.out",
              },
              0.1
            )

            /* Inner image zoom */

            .from(
              photo,
              {
                scale: 1.15,
                duration: 1.15,
              },
              0.1
            )

            /* Heading and paragraph reveal */

            .from(
              text,
              {
                y: 22,
                autoAlpha: 0,
                duration: 0.7,
                stagger: 0.12,
              },
              0.35
            );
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
      className="overflow-hidden bg-[#F7F4EF] py-12 text-[#302820] sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1800px] space-y-12 lg:space-y-7">

        {/* ================= MISSION ROW ================= */}

        <div
          data-direction="right"
          className="mv-row relative isolate grid items-center gap-5 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.68fr)_minmax(0,1fr)] lg:gap-x-[2.5%] lg:px-0"
        >
          {/* Right side background panel */}

          <div
            aria-hidden="true"
            className="mv-band absolute inset-y-[8%] left-1/2 right-0 -z-10 hidden bg-[#EDE5D8] lg:block"
          />

          {/* Main section heading */}

          <div className="mv-heading pb-3 lg:pl-[5.5vw] lg:pb-0">
            <h2
              id={headingId}
              className="text-[clamp(38px,4.8vw,82px)] font-bold leading-[1.08] tracking-[-0.055em]"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="mv-title-line block">
                  Our Mission
                </span>
              </span>

              <span className="block overflow-hidden pb-[0.06em]">
                <span className="mv-title-line block">
                  &amp; Vision
                </span>
              </span>
            </h2>

            <div
              aria-hidden="true"
              className="mv-gold-line mt-5 h-[4px] w-24 bg-[#B89B65] sm:mt-7 sm:w-32"
            />
          </div>

          {/* Mission circular image */}

          <div className="mv-circle relative z-10 mx-auto aspect-square w-[72%] max-w-[380px] overflow-hidden rounded-full border-[3px] border-[#B89B65] bg-[#EDE5D8] lg:w-full">
            <Image
              unoptimized
              src={missionImage}
              alt="Industrial chemical powder being examined by a gloved technician"
              fill
              sizes="(max-width: 1023px) 72vw, 25vw"
              className="mv-photo object-cover object-center"
            />
          </div>

          {/* Mission content */}

          <div className="-mt-16 rounded-2xl bg-[#EDE5D8] px-6 pb-7 pt-20 text-center sm:px-10 lg:mt-0 lg:rounded-none lg:bg-transparent lg:py-10 lg:pl-0 lg:pr-[5vw] lg:text-left">

            <h3 className="mv-text text-[clamp(28px,3.2vw,53px)] font-bold leading-[1.1] tracking-[-0.04em]">
              Our Mission
            </h3>

            <p className="mv-text mt-4 text-[15px] leading-[1.7] text-[#655B50] sm:text-[17px] xl:text-[19px]">
              To supply quality industrial chemicals and raw
              materials that meet the diverse requirements of
              our customers, with reliable service and
              consistent support.
            </p>

          </div>
        </div>

        {/* ================= VISION ROW ================= */}

        <div
          data-direction="left"
          className="mv-row relative isolate grid items-center gap-5 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.68fr)_minmax(0,1fr)] lg:gap-x-[2.5%] lg:px-0"
        >
          {/* Left side background panel */}

          <div
            aria-hidden="true"
            className="mv-band absolute inset-y-[8%] left-0 right-1/2 -z-10 hidden bg-[#EDE5D8] lg:block"
          />

          {/* Vision circular image */}

          <div className="mv-circle relative z-10 mx-auto aspect-square w-[72%] max-w-[380px] overflow-hidden rounded-full border-[3px] border-[#B89B65] bg-[#EDE5D8] lg:col-start-2 lg:row-start-1 lg:w-full">
            <Image
              unoptimized
              src={visionImage}
              alt="Organized industrial warehouse with chemical product sacks on pallets"
              fill
              sizes="(max-width: 1023px) 72vw, 25vw"
              className="mv-photo object-cover object-center"
            />
          </div>

          {/* Vision content */}

          <div className="-mt-16 rounded-2xl bg-[#EDE5D8] px-6 pb-7 pt-20 text-center sm:px-10 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:rounded-none lg:bg-transparent lg:py-10 lg:pl-[5.5vw] lg:pr-0 lg:text-left">

            <h3 className="mv-text text-[clamp(28px,3.2vw,53px)] font-bold leading-[1.1] tracking-[-0.04em]">
              Our Vision
            </h3>

            <p className="mv-text mt-4 text-[15px] leading-[1.7] text-[#655B50] sm:text-[17px] xl:text-[19px]">
              To become a trusted partner for industries across
              India, building long-term relationships through
              quality, reliability and responsible growth.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}