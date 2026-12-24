"use client";

import { Suspense, useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y } from "swiper/modules";
import {
  Mountain, Layers3, FlaskConical, Hexagon, Gem, Boxes,
  Sparkles, ChevronLeft, ChevronRight, Pause, Play,
} from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  {
    title: "Titanium",
    description: "High-performance TiO₂ for paints, plastics, inks and more.",
    image: "/categories/titanium.png",
    href: "/products/titanium-dioxide",
    icon: Mountain,
  },
  {
    title: "Wax",
    description: "Premium waxes for coatings, printing, packaging and PVC.",
    image: "/categories/wax.png",
    href: "/products/wax",
    icon: Layers3,
  },
  {
    title: "OB",
    description: "Optical brighteners for plastics, textiles, paper and detergents.",
    image: "/categories/ob.png",
    href: "/products/optical-brightener",
    icon: FlaskConical,
  },
  {
    title: "Lithopone",
    description: "A versatile white pigment for paints, plastics, rubber and inks.",
    image: "/categories/lithopone.png",
    href: "/products/lithopone",
    icon: Hexagon,
  },
  {
    title: "Calcium",
    description: "Calcium carbonate for fillers, coatings, plastics and paper.",
    image: "/categories/calcium.png",
    href: "/products/calcium-carbonate",
    icon: Gem,
  },
  {
    title: "Barium",
    description: "Barium sulphate for industrial coatings, plastics and fillers.",
    image: "/categories/barium.png",
    href: "/products/barium-sulphate",
    icon: Boxes,
  },
  {
    title: "Aluminium Powder",
    description: "Metallic powder for specialist coatings and industrial applications.",
    image: "/categories/aluminium-powder.png",
    href: "/products/aluminium-powder",
    icon: Sparkles,
  },
];

export default function ProductCategories() {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);
  const headingId = useId();
  const [isPlaying, setIsPlaying] = useState(false);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      tl.from(".pc-line", {
        scaleX: 0, duration: 0.65, stagger: 0.1, ease: "power3.out",
      })
        .from(".pc-eyebrow", {
          autoAlpha: 0, y: 12, duration: 0.5,
        }, "-=0.4")
        .from(".pc-heading", {
          yPercent: 110, duration: 0.95, ease: "power4.out",
        }, "-=0.3")
        .from(".pc-description", {
          autoAlpha: 0, y: 20, duration: 0.65,
        }, "-=0.5")
        .from(".pc-slider-reveal", {
          autoAlpha: 0, y: 45, duration: 0.85, ease: "power3.out",
        }, "-=0.35");
    }, sectionRef);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduce = () => {
      if (mq.matches) swiperRef.current?.autoplay?.stop();
    };
    mq.addEventListener("change", reduce);
    return () => {
      mm.revert();
      mq.removeEventListener("change", reduce);
    };
  }, []);

  function toggleAutoplay() {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;
    if (swiper.autoplay.running) swiper.autoplay.stop();
    else swiper.autoplay.start();
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="overflow-hidden bg-[#F7F4EF] py-6 sm:py-12"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="mx-auto mb-9 max-w-[1300px] text-center lg:mb-12">
          <div className="mb-4 flex items-center justify-center gap-3 sm:gap-5">
            <span className="pc-line h-[2px] w-8 origin-right bg-[#B89B65] sm:w-16" />
            <span className="pc-eyebrow text-sm font-semibold text-[#8E6B35] sm:text-lg">
              Our Product Categories
            </span>
            <span className="pc-line h-[2px] w-8 origin-left bg-[#B89B65] sm:w-16" />
          </div>
          <div className="overflow-hidden pb-2">
            <h2
              id={headingId}
              className="pc-heading text-[34px] font-bold leading-[1.12] tracking-[-0.045em] text-[#302820] sm:text-[46px] lg:text-[56px] xl:text-[62px]"
            >
              Wide Range of{" "}
              <span className="text-[#8E6B35]">Industrial Materials</span>
            </h2>
          </div>
          <p className="pc-description mx-auto mt-3 max-w-[1000px] text-[15px] leading-relaxed text-[#4A423A] sm:text-[17px] lg:text-[19px]">
            A comprehensive portfolio of high-quality chemical and mineral
            products for diverse industrial applications.
          </p>
        </div>

        {/* Product carousel */}
        <div className="pc-slider-reveal relative">
          {/* Swiper reads the current time while rendering, so it cannot be prerendered */}
          <Suspense fallback={<div aria-hidden="true" className="h-[462px]" />}>
            <Swiper
              modules={[Autoplay, Pagination, A11y]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                  swiper.autoplay.stop();
                }
                setIsPlaying(swiper.autoplay.running);
              }}
              onAutoplayStart={() => setIsPlaying(true)}
              onAutoplayStop={() => setIsPlaying(false)}
              slidesPerView={1}
              spaceBetween={14}
              speed={750}
              rewind
              grabCursor
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{ clickable: true }}
              breakpoints={{
                540: { slidesPerView: 2, spaceBetween: 16 },
                900: { slidesPerView: 3, spaceBetween: 18 },
                1200: { slidesPerView: 4, spaceBetween: 16 },
                1536: { slidesPerView: 4, spaceBetween: 20 },
              }}
              className="pc-swiper"
            >
              {CATEGORIES.map((category, index) => {
                const Icon = category.icon;
                const alternate = index % 2 !== 0;
                return (
                  <SwiperSlide key={category.title}>
                    <Link
                      href={category.href}
                      aria-label={`Explore ${category.title}`}
                      className={`pc-card group relative isolate flex h-full min-h-[420px] flex-col overflow-hidden rounded-[28px] p-6 transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#8E6B35] sm:rounded-[30px]   ${
                        alternate ? "bg-[#F2ECE2] hover:bg-[#EDE5D8]" : "bg-[#EDE5D8] hover:bg-[#E5D9C8]"
                      }`}
                    >
                      {/* Rounded lower colour field, matching the reference */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute -bottom-[32%] -right-[48%] -z-10 h-[74%] w-[190%] -rotate-[22deg] rounded-[50%] ${
                          alternate ? "bg-[#E6D8C1]" : "bg-[#DCCDB6]"
                        }`}
                      />
                      <div className="relative z-10">
                       
                        <h3 className="text-[27px] font-bold leading-tight tracking-[-0.035em] text-[#302820] xl:text-[32px]">
                          {category.title}
                        </h3>
                        <p className="mt-2 text-[14px] leading-4 text-[#4A423A] md:text-[14px]">
                          {category.description}
                        </p>
                      </div>
                      {/* Independent transparent product bag asset */}
                      <div className="relative -mx-3 mt-auto h-[245px] sm:h-[260px] xl:h-[280px]">
                        <Image
                          unoptimized
                          src={`${category.image}`}
                          alt={`${category.title} product packaging`}
                          fill
                          sizes="(max-width: 539px) 90vw, (max-width: 899px) 46vw, (max-width: 1199px) 30vw, 24vw"
                          className="object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                        />
                      </div>
                    </Link>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </Suspense>

          {/* Floating side arrows */}
          <button
            type="button"
            aria-label="Previous category"
            onClick={() => swiperRef.current?.slidePrev()}
            className="absolute left-0 top-[45%] z-20 flex h-10 w-10 -translate-x-1/3 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#302820] shadow-[0_5px_20px_rgba(48,40,32,0.12)] transition-colors hover:bg-[#302820] hover:text-white sm:h-12 sm:w-12 lg:-translate-x-1/2"
          >
            <ChevronLeft aria-hidden="true" size={24} strokeWidth={2} />
          </button>
          <button
            type="button"
            aria-label="Next category"
            onClick={() => swiperRef.current?.slideNext()}
            className="absolute right-0 top-[45%] z-20 flex h-10 w-10 translate-x-1/3 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#302820] shadow-[0_5px_20px_rgba(48,40,32,0.12)] transition-colors hover:bg-[#302820] hover:text-white sm:h-12 sm:w-12 lg:translate-x-1/2"
          >
            <ChevronRight aria-hidden="true" size={24} strokeWidth={2} />
          </button>

          <div className="mt-1 flex justify-end">
            <button
              type="button"
              onClick={toggleAutoplay}
              aria-label={isPlaying ? "Pause automatic sliding" : "Resume automatic sliding"}
              className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#655B50] hover:bg-[#EDE5D8]"
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .pc-swiper { padding-bottom: 42px; }
        .pc-swiper .swiper-wrapper { align-items: stretch; }
        .pc-swiper .swiper-slide { height: auto; display: flex; }
        .pc-swiper .pc-card { width: 100%; }
        .pc-swiper .swiper-pagination {
          bottom: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
        }
        .pc-swiper .swiper-pagination-bullet {
          width: 11px;
          height: 11px;
          border-radius: 30px;
          background: #D6CCBE;
          opacity: 1;
          transition: width 0.35s ease, background 0.35s ease;
        }
        .pc-swiper .swiper-pagination-bullet-active {
          width: 28px;
          background: #B89B65;
        }
        @media (prefers-reduced-motion: reduce) {
          .pc-swiper .swiper-wrapper,
          .pc-swiper .pc-card,
          .pc-swiper .pc-card * {
            transition-duration: 0ms !important;
          }
        }
      `}</style>
    </section>
  );
}
