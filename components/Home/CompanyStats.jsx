
"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  CalendarDays,
  Warehouse,
  UsersRound,
  UserRoundCheck,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    value: 8,
    suffix: "+",
    label: "Years of Experience",
    icon: CalendarDays,
  },
  {
    value: 2,
    suffix: "+",
    label: "Warehouses",
    icon: Warehouse,
  },
  {
    value: 100,
    suffix: "+",
    label: "Employees",
    icon: UsersRound,
  },
  {
    value: 400,
    suffix: "+",
    label: "Active Customers",
    icon: UserRoundCheck,
  },
];

export default function CompanyStats() {
  const sectionRef = useRef(null);
  const bannerRef = useRef(null);
  const cardsRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {

          // =====================================
          // 01 — BANNER REVEAL
          // =====================================

          const bannerTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: bannerRef.current,
              start: "top 90%",
              once: true,
            },
          });

          bannerTimeline
            .from(bannerRef.current, {
              opacity: 0,
              y: 35,
              duration: 0.9,
              ease: "power3.out",
            })
            .from(
              ".stats-gold-line",
              {
                scaleX: 0,
                duration: 0.7,
                stagger: 0.1,
                ease: "power3.out",
              },
              "-=0.5"
            )
            .from(
              ".stats-eyebrow",
              {
                opacity: 0,
                y: 15,
                duration: 0.6,
                ease: "power3.out",
              },
              "-=0.5"
            )
            .from(
              ".stats-heading",
              {
                yPercent: 110,
                duration: 1,
                ease: "power4.out",
              },
              "-=0.3"
            )
            .from(
              ".stats-description",
              {
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: "power3.out",
              },
              "-=0.5"
            );

          // =====================================
          // 02 — FACTORY BACKGROUND ANIMATION
          // =====================================

          gsap.from(".stats-factory-image", {
            opacity: 0,
            x: 60,
            scale: 1.12,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bannerRef.current,
              start: "top 85%",
              once: true,
            },
          });

          // =====================================
          // 03 — STATISTICS CARDS
          // =====================================

          const cards = gsap.utils.toArray(".stats-card");

          const cardsTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 88%",
              once: true,
            },
          });

          cardsTimeline
            .from(cards, {
              opacity: 0,
              y: 55,
              scale: 0.94,
              duration: 0.9,
              stagger: 0.13,
              ease: "power3.out",
            })
            .from(
              ".stats-icon",
              {
                opacity: 0,
                scale: 0.5,
                y: 12,
                duration: 0.65,
                stagger: 0.13,
                ease: "back.out(1.6)",
              },
              "-=0.8"
            )
            .from(
              ".stats-label",
              {
                opacity: 0,
                y: 12,
                duration: 0.6,
                stagger: 0.1,
                ease: "power3.out",
              },
              "-=0.6"
            );

          // =====================================
          // 04 — ANIMATED NUMBER COUNTERS
          // =====================================

          cards.forEach((card, index) => {
            const element = card.querySelector(".stats-counter");

            if (!element) return;

            const target = Number(element.dataset.value);

            const counter = {
              value: 0,
            };

            gsap.set(element, {
              textContent: 0,
            });

            cardsTimeline.to(
              counter,
              {
                value: target,
                duration: 2.2,
                ease: "power2.out",

                onUpdate: () => {
                  element.textContent = Math.round(
                    counter.value
                  ).toLocaleString("en-IN");
                },

                onComplete: () => {
                  element.textContent =
                    target.toLocaleString("en-IN");
                },
              },
              0.35 + index * 0.13
            );
          });

        }, sectionRef);

        return () => ctx.revert();
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="company-stats-heading"
      className="relative overflow-hidden bg-[#F7F4EF] py-12 sm:py-16 "
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">

        {/* =====================================
            ESPRESSO BACKGROUND BANNER
        ===================================== */}

        <div
          ref={bannerRef}
          className="relative isolate overflow-hidden rounded-[24px] bg-[#302820] px-5 pb-[110px] pt-10 text-center sm:rounded-[30px] sm:px-8 sm:pb-[125px] sm:pt-12 lg:rounded-[36px] lg:pb-[130px] lg:pt-12"
        >

          {/* Industrial Factory Background */}

          <div
            aria-hidden="true"
            className="stats-factory-image pointer-events-none absolute inset-y-0 right-0 -z-10 w-[65%] overflow-hidden sm:w-[48%] lg:w-[38%]"
          >
            <Image
              unoptimized
              src="/images/about/chemical-plant.webp"
              alt=""
              fill
              sizes="(max-width: 768px) 65vw, 550px"
              className="object-cover object-right opacity-30 mix-blend-luminosity"
            />

            {/* Blend Image With Espresso Background */}

            <div className="absolute inset-0 bg-gradient-to-r from-[#302820] via-[#302820]/40 to-transparent" />

            <div className="absolute inset-0 bg-gradient-to-t from-[#302820] via-transparent to-[#302820]/10" />
          </div>

          {/* =====================================
              SECTION EYEBROW
          ===================================== */}

          <div className="mb-4 flex items-center justify-center gap-3 sm:gap-5">

            <span className="stats-gold-line h-[2px] w-8 origin-right bg-[#B89B65] sm:w-16 lg:w-20" />

            <span className="stats-eyebrow text-[13px] font-semibold tracking-[0.04em] text-[#D4B77D] sm:text-[17px] lg:text-[20px]">
              Our Statistics
            </span>

            <span className="stats-gold-line h-[2px] w-8 origin-left bg-[#B89B65] sm:w-16 lg:w-20" />

          </div>

          {/* =====================================
              MAIN HEADING
          ===================================== */}

          <div className="overflow-hidden pb-2">
            <h2
              id="company-stats-heading"
              className="stats-heading font-serif text-[32px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#F7F4EF] sm:text-[42px] lg:text-[52px] xl:text-[58px]"
            >
              Our Company in Numbers
            </h2>
          </div>

          {/* Description */}

          <p className="stats-description mx-auto mt-3 max-w-[850px] text-[14px] leading-relaxed text-[#EDE5D8] sm:text-[16px] lg:text-[18px]">
            A glimpse of our growth, capability and the
            trust our clients place in us.
          </p>

        </div>

        {/* =====================================
            OVERLAPPING STATISTICS CARDS
        ===================================== */}

        <div
          ref={cardsRef}
          className="relative z-10 -mt-[70px] grid grid-cols-2 gap-3 px-3 sm:-mt-[100px] sm:gap-5 sm:px-7 lg:grid-cols-4 lg:gap-6 lg:px-9"
        >

          {STATS.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.label}
                aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
                className="stats-card group relative flex min-h-[165px] flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[#E4DDD3]/70 bg-[#FAF7F1] px-3 py-6 text-center shadow-[0_15px_35px_-12px_rgba(142,107,53,0.22)] transition-[background-color,border-color,box-shadow] duration-500 hover:border-[#B89B65]/60 hover:bg-white hover:shadow-[0_20px_45px_-12px_rgba(48,40,32,0.20)] sm:min-h-[200px] sm:rounded-[26px] sm:px-5 sm:py-5 lg:min-h-[220px] lg:rounded-[28px]"
              >

                {/* Gold Icon */}

                <div className="stats-icon mb-4 text-[#B89B65] sm:mb-5">

                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.8}
                    className="h-9 w-9 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 sm:h-11 sm:w-11 lg:h-[48px] lg:w-[48px]"
                  />

                </div>

                {/* Animated Number */}

                <div
                  aria-hidden="true"
                  className="flex items-baseline justify-center text-[38px] font-bold leading-none tracking-[-0.045em] text-[#302820] sm:text-[48px]  "
                >

                  <span
                    className="stats-counter tabular-nums"
                    data-value={stat.value}
                  >
                    {stat.value}
                  </span>

                  <span>{stat.suffix}</span>

                </div>

                {/* Statistic Label */}

                <p className="stats-label mt-3 text-[13px] font-medium leading-snug text-[#4A423A] sm:text-[16px] lg:text-[18px] xl:text-[20px]">
                  {stat.label}
                </p>

              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
