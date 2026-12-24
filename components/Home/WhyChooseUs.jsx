
"use client";

import { Suspense, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y } from "swiper/modules";

import {
  Factory,
  BadgeCheck,
  Globe2,
  FlaskConical,
  Handshake,
  Settings2,
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// FEATURES DATA
// ==========================================

const FEATURES = [
  {
    title: "Industry-Leading Expertise",
    description:
      "With years of experience as a top-tier Titanium Dioxide supplier and importer, we understand the complexities of sourcing, logistics, and compliance in the global chemical trade.",
    icon: Factory,
  },
  {
    title: "Consistent Product Quality",
    description:
      "Quality assurance is at the core of our business. All our products meet strict industry standards and undergo rigorous testing to ensure purity, performance, and reliability.",
    icon: BadgeCheck,
  },
  {
    title: "Global Import Network",
    description:
      "Our strong international partnerships allow us to import high-quality chemical compounds from trusted manufacturers worldwide, ensuring you get the best products at competitive prices.",
    icon: Globe2,
  },
  {
    title: "Specialized in Titanium Dioxide (TiO₂)",
    description:
      "We offer both rutile and anatase grades of Titanium Dioxide for versatile industrial applications with a focus on quality and consistency.",
    icon: FlaskConical,
  },
  {
    title: "Customer-Centric Approach",
    description:
      "We believe in building long-term relationships. Our team provides personalized support, technical guidance, and transparent communication at every stage.",
    icon: Handshake,
  },
  {
    title: "Customized Supply Solutions",
    description:
      "We tailor our services to meet your operational requirements, including bulk supply, urgent deliveries, or specialized product sourcing for niche applications.",
    icon: Settings2,
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);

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
            start: "top 85%",
            once: true,
          },
        });

        // Eyebrow Lines
        tl.from(".why-heading-line", {
          scaleX: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
        })

          // Eyebrow Text
          .from(
            ".why-eyebrow-text",
            {
              opacity: 0,
              y: 15,
              duration: 0.6,
              ease: "power3.out",
            },
            "-=0.5"
          )

          // Main Heading
          .from(
            ".why-heading",
            {
              yPercent: 115,
              duration: 1.1,
              ease: "power4.out",
            },
            "-=0.35"
          )

          // Description
          .from(
            ".why-description",
            {
              opacity: 0,
              y: 25,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.6"
          )

          // Slider Reveal
          .from(
            ".why-slider",
            {
              opacity: 0,
              y: 65,
              duration: 1.1,
              ease: "power3.out",
            },
            "-=0.4"
          )

          // Navigation Reveal
          .from(
            ".why-navigation",
            {
              opacity: 0,
              y: 20,
              duration: 0.7,
              ease: "power3.out",
            },
            "-=0.5"
          );
      },
      sectionRef
    );

    // Reduced Motion Support
    mm.add("(prefers-reduced-motion: reduce)", () => {
      swiperRef.current?.autoplay?.stop();
      setIsPlaying(false);
    });

    return () => mm.revert();
  }, []);

  // ==========================================
  // SLIDER CONTROLS
  // ==========================================

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const toggleAutoplay = () => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;

    if (isPlaying) {
      swiper.autoplay.stop();
      setIsPlaying(false);
    } else {
      swiper.autoplay.start();
      setIsPlaying(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-choose-heading"
      className="relative overflow-hidden bg-[#F7F4EF] py-6 sm:py-12"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">

        {/* ==========================================
            SECTION HEADING
        ========================================== */}

        <div className="mx-auto mb-10 max-w-[800px] text-center lg:mb-14">

          {/* Eyebrow */}

          <div className="mb-4 flex items-center justify-center gap-4">

            <span className="why-heading-line h-[2px] w-10 origin-right bg-[#B89B65] sm:w-14" />

            <span className="why-eyebrow-text text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8E6B35] sm:text-[13px]">
              Our Strengths
            </span>

            <span className="why-heading-line h-[2px] w-10 origin-left bg-[#B89B65] sm:w-14" />

          </div>

          {/* Main Heading */}

          <div className="overflow-hidden pb-2">
            <h2
              id="why-choose-heading"
              className="why-heading font-serif text-[36px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#302820] sm:text-[48px] lg:text-[58px]"
            >
              Why Choose Us
            </h2>
          </div>

          {/* Description */}

          <p className="why-description mx-auto mt-3 max-w-[650px] text-[15px] leading-[1.75] text-[#655B50] sm:text-[17px]">
            We deliver quality, reliability and consistent service,
            making us a trusted choice for businesses across India.
          </p>

        </div>

        {/* ==========================================
            FEATURES SLIDER
        ========================================== */}

        <div className="why-slider">

          {/* Swiper reads the current time while rendering, so it cannot be prerendered */}
          <Suspense fallback={<div aria-hidden="true" className="h-[385px] lg:h-[480px]" />}>
            <Swiper
              modules={[Autoplay, Pagination, A11y]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;

                if (
                  window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches
                ) {
                  swiper.autoplay.stop();
                  setIsPlaying(false);
                }
              }}
              slidesPerView={1}
              spaceBetween={16}
              centeredSlides={true}
              loop={true}
              speed={900}
              grabCursor={true}
              watchSlidesProgress={true}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
                dynamicBullets: false,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                  centeredSlides: false,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  centeredSlides: true,
                  spaceBetween: 24,
                },
              }}
              className="why-swiper"
            >
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <SwiperSlide key={feature.title}>

                    {/* ==========================================
                        FEATURE CARD
                    ========================================== */}

                    <article className="why-card group relative isolate flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-[22px] border border-[#E5DACC]/60 bg-[#EFE8DD] px-6 py-9 text-center transition-[background-color,border-color] duration-500 hover:border-[#B89B65]/40 hover:bg-[#EAE0D1] sm:px-8 lg:min-h-[380px] lg:rounded-[26px] lg:px-8">

                      {/* ==========================================
                          DYNAMIC BACKGROUND SVG ICON
                      ========================================== */}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
                      >
                        <Icon
                          strokeWidth={0.8}
                          className="h-[240px] w-[240px] shrink-0 text-[#B89B65]/15 transition-transform duration-1000 ease-out group-hover:rotate-6 group-hover:scale-110 sm:h-[270px] sm:w-[270px] xl:h-[300px] xl:w-[300px]"
                        />
                      </div>

                      {/* ==========================================
                          CARD NUMBER
                      ========================================== */}

                      <span
                        aria-hidden="true"
                        className="absolute right-6 top-5 text-[13px] font-medium tracking-[0.15em] text-[#8E6B35]/60"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* ==========================================
                          MAIN FOREGROUND ICON
                      ========================================== */}

                      <div className="relative mb-6 flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full bg-[#302820] text-[#D4B77D] transition-[background-color,color,transform] duration-500 group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-[#8E6B35] group-hover:text-white lg:h-[76px] lg:w-[76px]">

                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.65}
                          className="h-8 w-8 lg:h-9 lg:w-9"
                        />

                      </div>

                      {/* ==========================================
                          FEATURE TITLE
                      ========================================== */}

                      <h3 className="relative font-serif text-[25px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#302820] lg:text-[28px]">

                        {feature.title}

                      </h3>

                      {/* ==========================================
                          MUTED GOLD DIVIDER
                      ========================================== */}

                      <span
                        aria-hidden="true"
                        className="relative my-5 h-[2px] w-12 shrink-0 rounded-full bg-[#B89B65] transition-[width] duration-500 group-hover:w-20"
                      />

                      {/* ==========================================
                          FEATURE DESCRIPTION
                      ========================================== */}

                      <p className="relative max-w-[380px] text-[14px] leading-[1.8] text-[#655B50] lg:text-[15px]">

                        {feature.description}

                      </p>

                    </article>

                  </SwiperSlide>
                );
              })}
            </Swiper>
          </Suspense>

          {/* ==========================================
              SLIDER NAVIGATION
          ========================================== */}

          <div className="why-navigation mt-5 flex items-center justify-center gap-3 sm:gap-4">

            {/* Previous Button */}

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous feature"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#B89B65]/60 bg-transparent text-[#302820] transition-all duration-300 hover:border-[#302820] hover:bg-[#302820] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E6B35] sm:h-12 sm:w-12"
            >
              <ArrowLeft
                size={21}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />
            </button>

            {/* Play / Pause Button */}

            <button
              type="button"
              onClick={toggleAutoplay}
              aria-label={
                isPlaying
                  ? "Pause automatic sliding"
                  : "Resume automatic sliding"
              }
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B89B65]/60 text-[#8E6B35] transition-colors duration-300 hover:border-[#302820] hover:bg-[#302820] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E6B35] sm:h-12 sm:w-12"
            >
              {isPlaying ? (
                <Pause size={17} strokeWidth={1.8} />
              ) : (
                <Play size={17} strokeWidth={1.8} />
              )}
            </button>

            {/* Next Button */}

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next feature"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#B89B65]/60 bg-transparent text-[#302820] transition-all duration-300 hover:border-[#302820] hover:bg-[#302820] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E6B35] sm:h-12 sm:w-12"
            >
              <ArrowRight
                size={21}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </button>

          </div>

        </div>
      </div>

      {/* ==========================================
          SWIPER CUSTOM CSS
      ========================================== */}

      <style jsx global>{`
        .why-swiper {
          padding-top: 5px;
          padding-bottom: 40px;
        }

        .why-swiper .swiper-wrapper {
          align-items: stretch;
        }

        .why-swiper .swiper-slide {
          height: auto;
        }

        .why-swiper .why-card {
          height: 100%;
          transform: translateY(0);
          transition:
            transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.5s ease,
            border-color 0.5s ease;
        }

        /* Pagination */

        .why-swiper .swiper-pagination {
          bottom: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }

        .why-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          margin: 0 3px;
          border-radius: 20px;
          background: #b89b65;
          opacity: 0.4;
          transition:
            width 0.4s ease,
            opacity 0.4s ease,
            background-color 0.4s ease;
        }

        .why-swiper .swiper-pagination-bullet-active {
          width: 28px;
          opacity: 1;
          background: #8e6b35;
        }

        /* Lowered Center Card — Desktop Only */

        @media (min-width: 1024px) {
          .why-swiper {
            padding-bottom: 95px;
          }

          .why-swiper .swiper-slide-active .why-card {
            transform: translateY(55px);
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .why-swiper .why-card,
          .why-swiper .why-card *,
          .why-swiper .swiper-pagination-bullet {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
