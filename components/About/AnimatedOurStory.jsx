"use client";

import { useId, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const GROW_DISTANCE = 0.467;

const STORY_CSS = `
  @media (prefers-reduced-motion: no-preference) {
    .story-stage {
      --story-start: 0.422;
      --story-gap: 1.2%;
      --story-ratio: 16 / 9;
      --story-half: 28.125%;
      --story-center: 1.018;

      /* Reduced section height */
      --story-min-height: 34vw;

      --story-screen: max(
        65vh - var(--story-navbar, 0px),
        var(--story-min-height),
        320px
      );
    }

    @supports (height: 100svh) {
      .story-stage {
        --story-screen: max(
          65svh - var(--story-navbar, 0px),
          var(--story-min-height),
          320px
        );
      }
    }

    /* Corrected heading spacing */

    .story-stage .story-heading {
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      height: var(--story-screen);
      padding-top: clamp(28px, 5vh, 60px);
      padding-bottom: 0;
    }

    /* Photo gallery positioning */

    .story-stage .story-gallery {
      display: block;
      padding: 0;

      margin-top: calc(
        var(--story-screen) * (var(--story-center) - 1) -
        var(--story-half)
      );
    }

    /* Middle photograph */

    .story-stage .story-main {
      width: 100%;
      aspect-ratio: var(--story-ratio);
      transform: scale(var(--story-start));
      will-change: transform;
    }

    /* Side photographs */

    .story-stage .story-side {
      --story-side: calc(
        (1 - var(--story-start)) * 50% -
        var(--story-gap)
      );

      position: absolute;
      top: calc(50% - var(--story-side) / 2);
      width: var(--story-side);
      height: var(--story-side);
      aspect-ratio: auto;
      will-change: transform;
    }

    .story-stage .story-left {
      left: 0;
    }

    .story-stage .story-right {
      right: 0;
    }
  }

  /* Mobile and portrait tablets */

  @media (prefers-reduced-motion: no-preference)
    and (max-aspect-ratio: 1/1) {

    .story-stage {
      --story-min-height: 58vw;
      --story-start: 0.54;
      --story-gap: 2%;
      --story-ratio: 4 / 5;
      --story-half: 62.5%;
    }
  }
`;

export default function AnimatedOurStory({
  warehouseImage = "/aboutleft.webp",
  inspectionImage = "/aboutleft.webp",
  productsImage = "/aboutleft.webp",
  navbarHeight = 0,
}) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const headingRef = useRef(null);
  const mainRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const leadRef = useRef(null);
  const bodyRef = useRef(null);

  const headingId = useId();

  const offset = Math.max(0, Number(navbarHeight) || 0);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const stage = stageRef.current;
        const heading = headingRef.current;
        const main = mainRef.current;

        /* ================= IMAGE EXPANSION ================= */

        const startScale = () =>
          parseFloat(
            getComputedStyle(stage).getPropertyValue(
              "--story-start"
            )
          ) || 0.422;

        const push = () =>
          ((1 - startScale()) / 2) * stage.offsetWidth;

        gsap
          .timeline({
            defaults: {
              ease: "none",
              duration: 1,
            },
            scrollTrigger: {
              trigger: stage,
              start: `clamp(top top+=${offset})`,
              end: () =>
                `+=${heading.offsetHeight * GROW_DISTANCE}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })

          /* Expand center image */

          .fromTo(
            main,
            {
              scale: startScale,
            },
            {
              scale: 1,
            },
            0
          )

          /* Move left image */

          .fromTo(
            leftRef.current,
            {
              x: 0,
            },
            {
              x: () => -push(),
            },
            0
          )

          /* Move right image */

          .fromTo(
            rightRef.current,
            {
              x: 0,
            },
            {
              x: push,
            },
            0
          )

          /* Fade heading while scrolling */

          .fromTo(
            heading,
            {
              autoAlpha: 1,
            },
            {
              autoAlpha: 0,
              duration: 0.62,
              ease: "power1.out",
            },
            0
          );

        /* ================= SPLIT TEXT ANIMATION ================= */

        const split = SplitText.create(leadRef.current, {
          type: "lines",
          mask: "lines",
          autoSplit: true,

          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 105,
              duration: 0.9,
              stagger: 0.09,
              ease: "power3.out",

              scrollTrigger: {
                trigger: leadRef.current,
                start: "top 96%",
                once: true,
              },
            }),
        });

        /* ================= DESCRIPTION REVEAL ================= */

        gsap.from(bodyRef.current, {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power2.out",

          scrollTrigger: {
            trigger: bodyRef.current,
            start: "top 98%",
            once: true,
          },
        });

        return () => split.revert();
      },

      sectionRef
    );

    return () => mm.revert();
  }, [offset]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="bg-white text-ink"
    >
      {/* ================= CINEMATIC INTRO ================= */}

      <div
        ref={stageRef}
        style={{
          "--story-navbar": `${offset}px`,
        }}
        className="story-stage relative overflow-hidden bg-white"
      >
        {/* ================= HEADING ================= */}

        <div
          ref={headingRef}
          className="story-heading relative mx-auto max-w-[1100px] px-5 pb-6 pt-8 text-center sm:px-8 sm:pt-10"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Aanya Enterprises
          </p>

          <h2
            id={headingId}
            className="text-[clamp(35px,6.3vw,90px)] font-bold leading-[1.03] tracking-[-0.055em]"
          >
            Connecting industries

            <span className="mt-1 block text-gold">
              with the right materials.
            </span>
          </h2>
        </div>

        {/* ================= IMAGE GALLERY ================= */}

        <div className="story-gallery relative grid grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-8">

          {/* Center Image */}

          <div
            ref={mainRef}
            className="story-main relative z-10 col-span-2 aspect-[4/3] overflow-hidden bg-soft sm:aspect-[16/9]"
          >
            <Image
              unoptimized
              src={warehouseImage}
              alt="Industrial chemical materials stored in a warehouse"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Left Image */}

          <div
            ref={leftRef}
            className="story-side story-left relative aspect-[4/3] overflow-hidden bg-soft"
          >
            <Image
              unoptimized
              src={inspectionImage}
              alt="Gloved hand inspecting fine white industrial chemical powder"
              fill
              sizes="(prefers-reduced-motion: reduce) 48vw, 30vw"
              className="object-cover object-center"
            />
          </div>

          {/* Right Image */}

          <div
            ref={rightRef}
            className="story-side story-right relative aspect-[4/3] overflow-hidden bg-soft"
          >
            <Image
              unoptimized
              src={productsImage}
              alt="Selection of industrial chemical products"
              fill
              sizes="(prefers-reduced-motion: reduce) 48vw, 30vw"
              className="object-cover object-center"
            />
          </div>

        </div>
      </div>

      {/* ================= OUR STORY CONTENT ================= */}

      <div className="px-5 pb-16 pt-10 sm:px-10 sm:pb-12 sm:pt-14 lg:px-[7.3%] lg:pb-12 lg:pt-16">

        {/* Section Label */}

        <div className="mb-6 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="h-[2px] w-12 bg-gold"
          />

          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Our Story
          </h3>
        </div>

        {/* Main Animated Paragraph */}

        <p
          ref={leadRef}
          className="text-[clamp(24px,2.6vw,46px)] font-medium leading-[1.25] tracking-[-0.03em] "
        >
          Aanya Enterprises focuses on supplying industrial
          chemicals and raw materials to diverse manufacturing
          industries.
        </p>

        {/* Supporting Description */}

        <p
          ref={bodyRef}
          className="mt-10 max-w-full text-[15px] leading-[1.8] text-muted sm:text-[17px]  "
        >
          Our product range includes titanium dioxide, lithopone,
          optical brighteners, waxes and calcium carbonate.
          Our approach begins with understanding each
          customer&apos;s application and material requirements,
          then coordinating sourcing and supply.
          Our product range includes titanium dioxide, lithopone, optical brighteners, waxes and calcium carbonate. Our approach begins with understanding each customer's application and material requirements, then coordinating sourcing and supply.
           Our product range includes titanium dioxide, lithopone,
          optical brighteners, waxes and calcium carbonate.
          Our approach begins with understanding each
          customer&apos;s application and material requirements,
          then coordinating sourcing and supply.
          Our product range includes titanium dioxide, lithopone, optical brighteners, waxes and calcium carbonate. Our approach begins with understanding each customer's application and material requirements, then coordinating sourcing and supply.


        </p>

      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: STORY_CSS,
        }}
      />
    </section>
  );
}