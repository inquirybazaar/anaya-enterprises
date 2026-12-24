
"use client";

import { Suspense, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Scrollbar, FreeMode, A11y } from "swiper/modules";

import { ArrowUpRight, Factory } from "lucide-react";

import "swiper/css";
import "swiper/css/scrollbar";
import "swiper/css/free-mode";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// INDUSTRIES DATA
// ==========================================

const INDUSTRIES = [
  {
    id: 1,
    title: "Paint",
    description: "Coatings, décor and industrial paints",
    image: "/industries/paint.webp",
    background: "#D5F5BA",
    href: "/industries/paint",
  },
  {
    id: 2,
    title: "Ink",
    description: "Printing, packaging and industrial inks",
    image: "/industries/ink.webp",
    background: "#FFD0B0",
    href: "/industries/ink",
  },
  {
    id: 3,
    title: "Powder Washing",
    description: "Detergents, cleaners and washing powders",
    image: "/industries/powder-washing.webp",
    background: "#C7E4F6",
    href: "/industries/powder-washing",
  },
  {
    id: 4,
    title: "Paper",
    description: "Printing, writing and packaging paper",
    image: "/industries/paper.webp",
    background: "#E3DCF6",
    href: "/industries/paper",
  },
  {
    id: 5,
    title: "PVC Roster Batch",
    description: "Masterbatch solutions for PVC applications",
    image: "/industries/pvc.webp",
    background: "#F5E2CB",
    href: "/industries/pvc-roster-batch",
  },
  {
    id: 6,
    title: "UPVC Door & Window",
    description: "Profiles, frames and building applications",
    image: "/industries/upvc.webp",
    background: "#D5EBDD",
    href: "/industries/upvc-door-window",
  },
  {
    id: 7,
    title: "Quartz",
    description: "Engineered quartz and surface solutions",
    image: "/industries/quartz.webp",
    background: "#F8EAC1",
    href: "/industries/quartz",
  },
  {
    id: 8,
    title: "Leather",
    description: "Finishing, coating and leather processing",
    image: "/industries/leather.webp",
    background: "#F1D5D0",
    href: "/industries/leather",
  },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function IndustriesSection() {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);

  // ==========================================
  // GSAP ANIMATIONS
  // ==========================================

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        // Introduction Icon

        tl.from(".industry-intro-icon", {
          scale: 0,
          rotate: -45,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
        })

          // Introduction Text

          .from(
            ".industry-intro-text",
            {
              opacity: 0,
              y: 30,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.4"
          )

          // Large Heading Reveal

          .from(
            ".industry-heading-line",
            {
              yPercent: 115,
              duration: 1.2,
              stagger: 0.15,
              ease: "power4.out",
            },
            "-=0.5"
          )

          // Slider Entrance

          .from(
            ".industry-slider",
            {
              opacity: 0,
              y: 60,
              duration: 1,
              ease: "power3.out",
            },
            "-=0.6"
          )

          // Scrollbar

          .from(
            ".industry-scrollbar-wrapper",
            {
              opacity: 0,
              scaleX: 0.5,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.5"
          );

        // Decorative Line Drawing

        gsap.from(".industry-decoration-path", {
          strokeDashoffset: 1800,
          duration: 2.5,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        });
      },
      sectionRef
    );

    mm.add("(prefers-reduced-motion: reduce)", () => {
      swiperRef.current?.autoplay?.stop();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="industries-heading"
      className="relative isolate overflow-hidden bg-[#F7F4EF] py-12 sm:py-12"
    >
      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">

        {/* ==========================================
            DECORATIVE BACKGROUND LINE
        ========================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-24 -z-10 hidden h-[440px] w-[550px] overflow-hidden lg:block"
        >
          <svg
            viewBox="0 0 550 440"
            fill="none"
            className="h-full w-full"
          >
            <path
              className="industry-decoration-path"
              d="M30 -30C230 75 470 320 430 480C390 610 130 150 210 160C310 135 530 340 570 450"
              stroke="#B89B65"
              strokeWidth="1.6"
              strokeDasharray="1800"
              strokeDashoffset="0"
              opacity="0.45"
            />
          </svg>
        </div>

        {/* ==========================================
            SECTION HEADER
        ========================================== */}

        <div className="mb-10 grid items-center gap-8 lg:mb-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 xl:mb-14">

          {/* LEFT — INTRODUCTION */}

          <div className="max-w-[390px]">

            <div className="industry-intro-icon mb-5 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#302820] text-[#D4B77D] sm:h-[56px] sm:w-[56px]">

              <Factory
                size={26}
                strokeWidth={1.5}
                aria-hidden="true"
              />

            </div>

            <p className="industry-intro-text text-[15px] leading-[1.7] text-[#4A423A] sm:text-[17px] lg:text-[18px]">
              Supplying high-quality raw materials and chemical
              solutions for a wide range of industries.
            </p>

          </div>

          {/* RIGHT — LARGE HEADING */}

          <div>

            <h2
              id="industries-heading"
              className="text-[48px] font-semibold leading-[0.98] tracking-[-0.055em] text-[#302820] sm:text-[65px] lg:text-[clamp(65px,6.5vw,108px)]"
            >

              <span className="block overflow-hidden pb-2">
                <span className="industry-heading-line block">
                  Industries
                </span>
              </span>

              <span className="block overflow-hidden pb-3">
                <span className="industry-heading-line block">
                  We Serve
                </span>
              </span>

            </h2>

          </div>
        </div>

        {/* ==========================================
            INDUSTRIES SLIDER
        ========================================== */}

        <div className="industry-slider">

          {/* Swiper reads the current time while rendering, so it cannot be prerendered */}
          <Suspense fallback={<div aria-hidden="true" className="h-[328px] sm:h-[348px] lg:h-[355px] xl:h-[385px]" />}>
            <Swiper
              modules={[Autoplay, Scrollbar, FreeMode, A11y]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;

                if (
                  window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches
                ) {
                  swiper.autoplay.stop();
                }
              }}
              slidesPerView={1.08}
              spaceBetween={12}
              speed={850}
              grabCursor={true}
              freeMode={{
                enabled: true,
                sticky: true,
              }}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
                stopOnLastSlide: false,
              }}
              scrollbar={{
                draggable: true,
                hide: false,
              }}
              breakpoints={{
                480: {
                  slidesPerView: 1.5,
                  spaceBetween: 14,
                },
                640: {
                  slidesPerView: 2.1,
                  spaceBetween: 16,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 18,
                },
                1440: {
                  slidesPerView: 3.15,
                  spaceBetween: 20,
                },
              }}
              className="industries-swiper"
            >

              {INDUSTRIES.map((industry, index) => {
                const alternate = index % 2 !== 0;

                return (
                  <SwiperSlide key={industry.id}>

                    <article
                      style={{
                        backgroundColor: industry.background,
                      }}
                      className="industry-card group relative isolate h-[280px] overflow-hidden rounded-[28px] p-5 sm:h-[300px] sm:rounded-[32px] sm:p-6 xl:h-[330px] xl:rounded-[38px] xl:p-7"
                    >

                      {/* ==========================================
                          INDUSTRY IMAGE
                      ========================================== */}

                      <div
                        className={`absolute right-5 z-0 w-[47%] overflow-hidden sm:right-6 xl:right-7 ${
                          alternate
                            ? "bottom-5 h-[66%] sm:bottom-6 xl:bottom-7"
                            : "top-5 h-[68%] sm:top-6 xl:top-7"
                        }`}
                        style={{
                          clipPath: alternate
                            ? "url(#industry-image-shape-up)"
                            : "url(#industry-image-shape-down)",
                        }}
                      >

                        <Image
                          unoptimized
                          src={industry.image}
                          alt={`${industry.title} industry applications`}
                          fill
                          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 18vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />

                      </div>

                      {/* ==========================================
                          CARD CONTENT
                      ========================================== */}

                      <div
                        className={`relative z-10 flex w-[52%] flex-col items-start ${
                          alternate
                            ? "justify-start"
                            : "h-full justify-end"
                        }`}
                      >

                        {/* Category Badge */}

                        <span className="mb-3 inline-flex rounded-full border border-[#302820]/60 px-2.5 py-0.5 text-[10px] font-medium leading-tight text-[#302820] sm:text-[11px]">

                          Industry

                        </span>

                        {/* Industry Name */}

                        <h3 className="text-[22px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#302820] sm:text-[24px] xl:text-[29px]">

                          {industry.title}

                        </h3>

                        {/* Description */}

                        <p className="mt-2 text-[12px] leading-[1.5] text-[#302820]/85 sm:text-[14px] xl:text-[15px]">

                          {industry.description}

                        </p>

                      </div>

                      {/* ==========================================
                          ARROW BUTTON
                      ========================================== */}

                      <Link
                        href={industry.href}
                        aria-label={`Explore ${industry.title} industry`}
                        className={`absolute left-5 z-20 flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white text-[#302820] transition-all duration-500 hover:rotate-12 hover:bg-[#302820] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#302820] sm:left-6 sm:h-[48px] sm:w-[48px] xl:left-7 xl:h-[54px] xl:w-[54px] ${
                          alternate
                            ? "bottom-5 sm:bottom-6 xl:bottom-7"
                            : "top-5 sm:top-6 xl:top-7"
                        }`}
                      >

                        <ArrowUpRight
                          strokeWidth={1.8}
                          className="h-5 w-5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-6 sm:w-6"
                        />

                      </Link>

                    </article>

                  </SwiperSlide>
                );
              })}

            </Swiper>
          </Suspense>

          {/* Accessible Autoplay Control */}

          <div className="industry-scrollbar-wrapper mt-3 flex justify-end">
            <button
              type="button"
              onClick={(event) => {
                const swiper = swiperRef.current;

                if (!swiper || swiper.destroyed) return;

                if (swiper.autoplay.running) {
                  swiper.autoplay.stop();
                  event.currentTarget.textContent =
                    "Play slider";
                } else {
                  swiper.autoplay.start();
                  event.currentTarget.textContent =
                    "Pause slider";
                }
              }}
              className="text-xs font-medium text-[#655B50] underline-offset-4 hover:underline"
            >
              Pause / Play slider
            </button>
          </div>

        </div>

      </div>

      {/* ==========================================
          CUSTOM SVG IMAGE CLIP PATHS
      ========================================== */}

      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none absolute"
      >
        <defs>

          {/* Downward Sloping Image */}

          <clipPath
            id="industry-image-shape-down"
            clipPathUnits="objectBoundingBox"
          >
            <path
              d="
                M 0.18,0
                H 0.82
                Q 1,0 1,0.18
                V 0.82
                Q 1,1 0.82,0.98
                L 0.15,0.76
                Q 0,0.71 0,0.56
                V 0.18
                Q 0,0 0.18,0
                Z
              "
            />
          </clipPath>

          {/* Upward Sloping Image */}

          <clipPath
            id="industry-image-shape-up"
            clipPathUnits="objectBoundingBox"
          >
            <path
              d="
                M 0.15,0.24
                L 0.82,0.02
                Q 1,0 1,0.18
                V 0.82
                Q 1,1 0.82,1
                H 0.18
                Q 0,1 0,0.82
                V 0.44
                Q 0,0.29 0.15,0.24
                Z
              "
            />
          </clipPath>

        </defs>
      </svg>

      {/* ==========================================
          CUSTOM SWIPER STYLING
      ========================================== */}

      <style jsx global>{`
        .industries-swiper {
          padding-bottom: 48px;
          overflow: visible;
        }

        .industries-swiper .swiper-slide {
          height: auto;
        }

        .industries-swiper .swiper-scrollbar {
          position: absolute;
          left: 1%;
          bottom: 0;
          width: 98%;
          height: 7px;
          border-radius: 30px;
          background: #e7e1d8;
        }

        .industries-swiper .swiper-scrollbar-drag {
          background: #8e6b35;
          border-radius: 30px;
          cursor: grab;
        }

        .industries-swiper .swiper-scrollbar-drag:active {
          cursor: grabbing;
        }

        @media (min-width: 1024px) {
          .industries-swiper {
            padding-bottom: 55px;
          }

          .industries-swiper .swiper-scrollbar {
            height: 8px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .industry-card *,
          .industries-swiper .swiper-wrapper {
            transition-duration: 0ms !important;
          }
        }
      `}</style>

    </section>
  );
}
