"use client";

import { useId, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ASSET_PATH = "/about-materials";

const ORBIT_IMAGES = [
  {
    src: ASSET_PATH + "/paint.webp",
    position: "lg:left-[3%] lg:top-[5%]",
    size: "h-12 w-12 md:h-[72px] md:w-[72px] lg:h-[80px] lg:w-[80px] xl:h-[106px] xl:w-[106px]",
  },
  {
    src: ASSET_PATH + "/pigment.webp",
    position: "lg:left-[11%] lg:bottom-[5%] xl:left-[15%]",
    size: "h-10 w-10 md:h-[64px] md:w-[64px] lg:h-[76px] lg:w-[76px] xl:h-[112px] xl:w-[112px]",
  },
  {
    src: ASSET_PATH + "/pvc.webp",
    position: "lg:right-[3%] lg:top-[5%]",
    size: "h-12 w-12 md:h-[72px] md:w-[72px] lg:h-[80px] lg:w-[80px] xl:h-[106px] xl:w-[106px]",
  },
  {
    src: ASSET_PATH + "/paper.webp",
    position: "lg:right-[11%] lg:bottom-[5%] xl:right-[15%]",
    size: "h-10 w-10 md:h-[64px] md:w-[64px] lg:h-[76px] lg:w-[76px] xl:h-[112px] xl:w-[112px]",
  },
];

const TILE =
  "materials-tile relative isolate flex min-h-[126px] min-w-0 items-center justify-center overflow-hidden rounded-[30px] sm:min-h-[170px] sm:rounded-[44px] lg:min-h-[205px] lg:rounded-[56px]";

const LABEL =
  "relative z-10 overflow-hidden px-2 pb-[0.08em] text-[clamp(22px,3.2vw,46px)] font-semibold leading-[1.06] tracking-[-0.055em]";

function TileLabel({ children }) {
  return (
    <span className={LABEL}>
      <span className="materials-label block">{children}</span>
    </span>
  );
}

function PhotoTile({ src, children, objectPosition = "object-center" }) {
  return (
    <div className={TILE + " group bg-[#0D293D] text-white"}>
      {/* Separate layers keep entrance zoom and hover zoom independent. */}
      <div className="materials-tile-media absolute inset-0">
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 1023px) 50vw, (max-width: 1440px) 30vw, 420px"
          className={`object-cover ${objectPosition} transition-transform duration-700 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none`}
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-[#071D30]/60" />
      <TileLabel>{children}</TileLabel>
    </div>
  );
}

export default function AboutMaterialsSection({
  productsHref = "/products",
  contactHref = "/contact",
  supplyImage = ASSET_PATH + "/warehouse.webp",
  materialsImage = ASSET_PATH + "/titanium-dioxide.webp",
}) {
  const sectionRef = useRef(null);
  const headingId = useId();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const select = gsap.utils.selector(section);
    const intro = select(".materials-intro")[0];
    const grid = select(".materials-grid")[0];
    const arrowTile = select(".materials-arrow-tile")[0];
    const arrowIcon = select(".materials-arrow-icon")[0];
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1024px)",
        pointer: "(hover: hover) and (pointer: fine)",
      },
      (context) => {
        const { motion, desktop, pointer } = context.conditions;
        if (!motion) return;

        // 01 — Heading reveal, expanding photo circles and a short float.
        const introTL = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: intro,
            start: "top 88%",
            once: true,
          },
        });

        introTL
          .from(select(".materials-heading-line"), {
            yPercent: 115,
            duration: 0.95,
            stagger: 0.12,
            ease: "power4.out",
          })
          .from(
            select(".materials-copy"),
            { y: 20, opacity: 0, duration: 0.65 },
            "-=0.5"
          )
          .from(
            select(".materials-links > a"),
            { y: 15, opacity: 0, duration: 0.55, stagger: 0.1 },
            "-=0.4"
          )
          .from(
            select(".materials-orbit"),
            {
              x: (i) => desktop ? (i < 2 ? 65 : -65) : 0,
              y: (i) => desktop ? (i % 2 ? -22 : 22) : 18,
              scale: 0.2,
              rotation: (i) => (i % 2 ? -20 : 20),
              opacity: 0,
              duration: 0.85,
              stagger: { each: 0.09, from: "center" },
              ease: "back.out(1.5)",
            },
            0.2
          )
          .to(select(".materials-orbit-float"), {
            y: (i) => (i % 2 ? 7 : -9),
            duration: 1.05,
            repeat: 1,
            yoyo: true,
            stagger: 0.09,
            ease: "sine.inOut",
          }, ">-0.1");

        // 02 — Tiles unfold from the center; the outer cards follow.
        const tiles = select(".materials-tile");

        const tileTL = gsap.timeline({
          scrollTrigger: {
            trigger: grid,
            start: "top 90%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        });

        tileTL
          .from(tiles, {
            x: (i) => desktop ? [65, 25, -25, -65][i] : 0,
            y: 46,
            scale: 0.82,
            opacity: 0,
            duration: 0.9,
            stagger: { each: 0.15, from: "center" },
            ease: "back.out(1.12)",
          })
          .from(
            select(".materials-tile-media"),
            {
              scale: 1.24,
              duration: 1.15,
              stagger: 0.12,
              ease: "power3.out",
            },
            0.12
          )
          .from(
            select(".materials-label"),
            {
              yPercent: 110,
              duration: 0.75,
              stagger: 0.12,
              ease: "power4.out",
            },
            0.48
          )
          .from(
            select(".materials-arrow-reveal"),
            {
              x: -28,
              scale: 0.6,
              opacity: 0,
              duration: 0.7,
              ease: "back.out(1.6)",
            },
            0.5
          );

        // 03 — Desktop pointer parallax and magnetic CTA arrow.
        // All tweens are created once; events only retarget them.
        if (!pointer) return;

        const cleanup = [];
        const quickTweens = [];

        function movePair(element, duration = 0.55) {
          const moveX = gsap.quickTo(element, "x", {
            duration,
            ease: "power3.out",
          });
          const moveY = gsap.quickTo(element, "y", {
            duration,
            ease: "power3.out",
          });
          quickTweens.push(moveX.tween, moveY.tween);
          return {
            move: (x, y) => { moveX(x); moveY(y); },
            reset: () => { moveX(0); moveY(0); },
          };
        }

        const listen = (element, event, callback) => {
          element.addEventListener(event, callback, { passive: true });
          cleanup.push(() => element.removeEventListener(event, callback));
        };

        const clamp = gsap.utils.clamp(-1, 1);

        function pointerOffset(event, element) {
          const rect = element.getBoundingClientRect();
          return {
            x: clamp(((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2),
            y: clamp(((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2),
          };
        }

        if (desktop) {
          const orbits = select(".materials-orbit-parallax").map((element, i) => ({
            ...movePair(element, 0.7),
            strength: i % 2 ? 9 : 15,
            direction: i < 2 ? 1 : -1,
          }));

          listen(intro, "pointermove", (event) => {
            if (event.pointerType === "touch") return;
            const { x, y } = pointerOffset(event, intro);
            orbits.forEach(({ move, strength, direction }) => {
              move(x * strength * direction, y * strength);
            });
          });

          listen(intro, "pointerleave", () => {
            orbits.forEach(({ reset }) => reset());
          });
        }

        const magnetic = movePair(arrowIcon, 0.4);
        listen(arrowTile, "pointermove", (event) => {
          if (event.pointerType === "touch") return;
          const { x, y } = pointerOffset(event, arrowTile);
          magnetic.move(x * 23 + 4, y * 15);
        });
        listen(arrowTile, "pointerleave", magnetic.reset);
        listen(arrowTile, "blur", magnetic.reset);

        return () => {
          cleanup.forEach((remove) => remove());
          quickTweens.forEach((tween) => tween.kill());
        };
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="overflow-hidden bg-white px-4 py-10 text-[#0D293D] sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Centered introduction and circular industrial photos */}
        <div className="materials-intro relative mx-auto max-w-[1160px] text-center lg:min-h-[250px]">
          <div
            aria-hidden="true"
            className="mb-5 flex items-center justify-center gap-3 md:gap-5 lg:pointer-events-none lg:absolute lg:inset-0 lg:mb-0"
          >
            {ORBIT_IMAGES.map(({ src, position, size }) => (
              <div
                key={src}
                className={`materials-orbit relative shrink-0 lg:absolute ${position} ${size}`}
              >
                {/* Independent animation layers: reveal / float / parallax */}
                <div className="materials-orbit-float h-full w-full">
                  <div className="materials-orbit-parallax relative h-full w-full overflow-hidden rounded-full bg-[#EAF5FD] ring-4 ring-white shadow-[0_5px_16px_rgba(13,41,61,0.12)]">
                    <Image
                      src={src}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 767px) 48px, (max-width: 1023px) 72px, (max-width: 1279px) 80px, 112px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative mx-auto max-w-[550px] lg:py-2">
            <h2
              id={headingId}
              className="text-[clamp(34px,4.15vw,60px)] font-bold leading-[1.06] tracking-[-0.055em]"
            >
              <span className="block overflow-hidden pb-[0.07em]">
                <span className="materials-heading-line block">
                  Quality materials.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.07em]">
                <span className="materials-heading-line block text-[#0079CF]">
                  Reliable supply.
                </span>
              </span>
            </h2>

            <p className="materials-copy mx-auto mt-3 max-w-[450px] text-[15px] leading-[1.6] text-[#526575] sm:text-[17px]">
              Industrial chemicals and raw materials for your business.
            </p>

            <div className="materials-links mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              <Link
                href={productsHref}
                className="group inline-flex items-center gap-2 rounded-full border border-[#D5E7F4] bg-[#F4FAFF] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-[#E5F4FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0096FF]"
              >
                Explore Products
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform motion-safe:group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
              <Link
                href={contactHref}
                className="rounded-sm text-sm font-semibold underline-offset-4 hover:text-[#006BB7] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0096FF]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Four statement tiles */}
        <div className="materials-grid mx-auto mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-4 lg:grid-cols-[0.85fr_1.35fr_0.85fr_1.35fr] lg:gap-4">
          <div className={TILE + " bg-[#EFF7FD]"}>
            <TileLabel>We</TileLabel>
          </div>

          <PhotoTile src={supplyImage}>Supply</PhotoTile>

          <Link
            href={productsHref}
            aria-label="Explore our industrial materials"
            className={TILE + " materials-arrow-tile group bg-[#0096FF] text-[#0D293D] transition-colors hover:bg-[#45B5FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D293D]"}
          >
            <span className="materials-arrow-reveal">
              <span className="materials-arrow-icon block">
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.65}
                  className="h-12 w-12 sm:h-16 sm:w-16 lg:h-[78px] lg:w-[78px]"
                />
              </span>
            </span>
          </Link>

          <PhotoTile src={materialsImage}>Materials</PhotoTile>
        </div>
      </div>
    </section>
  );
}
