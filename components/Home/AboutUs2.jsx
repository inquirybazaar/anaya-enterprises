"use client";

import { useId, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Compass } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ASSET_PATH = "/about-materials";

const DEFAULT_STATS = [
  { value: 8, suffix: "", label: "Years of Experience" },
  { value: 2, suffix: "", label: "Warehouses" },
  { value: 100, suffix: "", label: "Employees" },
  { value: 400, suffix: "", label: "Active Customers" },
];

const COLLAGE = [
  {
    src: ASSET_PATH + "/titanium-dioxide.webp",
    alt: "White industrial pigment powder",
    position: "left-[3%] top-[30%] z-10",
    angle: "-rotate-[11deg]",
  },
  {
    src: ASSET_PATH + "/pigment.webp",
    alt: "Laboratory inspection of a pigment sample",
    position: "left-[33%] top-[17%] z-20",
    angle: "-rotate-[13deg]",
  },
  {
    src: ASSET_PATH + "/aboutright.webp",
    alt: "Packaged titanium dioxide",
    position: "right-[3%] top-[4%] z-30",
    angle: "rotate-[15deg]",
  },
];

const CARD =
  "about-company-card relative min-w-0 overflow-hidden rounded-[22px] sm:rounded-[26px]";

export default function AboutUs2({
  productsHref = "/products",
  warehouseSrc = ASSET_PATH + "/warehouse.webp",
  collageImages = COLLAGE,
  stats = DEFAULT_STATS,
}) {
  const sectionRef = useRef(null);
  const headingId = useId();
  const storyHeadingId = useId();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const select = gsap.utils.selector(section);
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const reveal = (target, scrollTrigger, vars = {}) =>
          gsap.from(select(target), {
            y: 24,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            ...vars,
            scrollTrigger: {
              trigger: select(scrollTrigger)[0],
              start: "top 88%",
              once: true,
            },
          });

        // 01 — Reveal the introductory typography.
        gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: select(".about-company-header")[0],
            start: "top 88%",
            once: true,
          },
        })
          .from(select(".about-company-eyebrow"), {
            x: -20,
            opacity: 0,
            duration: 0.55,
          })
          .from(select(".about-company-heading"), {
            y: 65,
            opacity: 0,
            duration: 0.9,
            ease: "power4.out",
          }, "-=0.25")
          .from(select(".about-company-intro"), {
            y: 14,
            opacity: 0,
            duration: 0.6,
          }, "-=0.45");

        // 02 — Reveal the cards and warehouse image.
        reveal(".about-company-card", ".about-company-grid", {
          y: 38,
          scale: 0.96,
          duration: 0.85,
          stagger: { each: 0.12, from: "center" },
        });

        gsap.from(select(".about-warehouse-media"), {
          scale: 1.16,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: select(".about-warehouse-card")[0],
            start: "top 88%",
            once: true,
          },
        });

        reveal(".about-company-left-content", ".about-company-left-card", {
          y: 18,
          delay: 0.14,
          stagger: 0.1,
        });

        // 03 — Photos fan out from a small central stack.
        const photos = select(".about-company-photo");
        gsap.from(photos, {
          x: (i) => [58, 0, -58][i] ?? 0,
          y: (i) => [-18, 16, 38][i] ?? 0,
          scale: 0.64,
          opacity: 0,
          duration: 0.95,
          delay: 0.2,
          stagger: 0.13,
          ease: "back.out(1.25)",
          scrollTrigger: {
            trigger: select(".about-collage-card")[0],
            start: "top 86%",
            once: true,
          },
        });

        reveal(".about-collage-copy", ".about-collage-card", {
          y: 16,
          delay: 0.48,
        });

        // 04 — Animate the statistics once, using the visible stat row.
        const counters = select("[data-about-counter]");
        const counterTL = gsap.timeline({
          scrollTrigger: {
            trigger: select(".about-company-stats")[0],
            start: "top 92%",
            once: true,
          },
        });

        counters.forEach((counter, index) => {
          const target = Number(counter.dataset.aboutCounter);
          const suffix = counter.dataset.suffix || "";
          const format = (value) => Math.round(value).toString() + suffix;
          const state = { value: 0 };

          counterTL.fromTo(
            state,
            { value: 0 },
            {
              value: target,
              duration: 1.7,
              ease: "power2.out",
              onStart: () => { counter.textContent = format(0); },
              onUpdate: () => { counter.textContent = format(state.value); },
              onComplete: () => { counter.textContent = format(target); },
            },
            index * 0.12
          );
        });

        // 05 — Reveal the lower company introduction.
        reveal(".about-company-story-reveal", ".about-company-story", {
          y: 24,
          stagger: 0.13,
          duration: 0.8,
        });

        // Restore final counter values when media preferences change.
        return () => {
          counters.forEach((counter) => {
            counter.textContent =
              counter.dataset.aboutCounter + (counter.dataset.suffix || "");
          });
        };
      },
      section
    );

    return () => mm.revert();
  }, [stats]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="overflow-hidden bg-white px-4 py-10 text-[#0D293D] sm:px-8 sm:py-14 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* 01 — Section introduction */}
        <header className="about-company-header mb-7 grid items-start gap-4 sm:mb-9 lg:grid-cols-[0.75fr_2fr] lg:gap-10">
          <div className="about-company-eyebrow flex items-center gap-3 pt-1 lg:pt-3">
            <span aria-hidden="true" className="h-[3px] w-9 shrink-0 rounded-full bg-[#0096FF] sm:w-12" />
            <span className="text-sm font-semibold text-[#0073C7] sm:text-[16px]">
              About Aanya Enterprises
            </span>
          </div>

          <div>
            <div className="overflow-hidden pb-1">
              <h2
                id={headingId}
                className="about-company-heading max-w-[1000px] text-[clamp(32px,4vw,62px)] font-bold leading-[1.08] tracking-[-0.055em]"
              >
                Connecting industries with the{" "}
                <span className="text-[#0079CF]">right materials.</span>
              </h2>
            </div>
            <p className="about-company-intro mt-3 max-w-[820px] text-[15px] leading-[1.65] text-[#526575] sm:text-[17px] lg:text-[19px]">
              We supply industrial chemicals and raw materials for diverse
              manufacturing needs.
            </p>
          </div>
        </header>

        {/* 02 — Main three-column editorial layout */}
        <div className="about-company-grid grid gap-3.5 md:grid-cols-2 sm:gap-4 lg:grid-cols-[0.88fr_1.38fr_1.15fr]">
          {/* Left: company introduction and product link */}
          <div className={CARD + " about-company-left-card flex min-h-[270px] flex-col justify-between gap-6 bg-[#EAF6FF] p-5 sm:p-7 lg:min-h-[350px] lg:p-7 xl:p-8"}>
            <div>
              <div className="about-company-left-content mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#A9D6F7] bg-white/50 text-[#0079CF]">
                <Compass size={35} strokeWidth={1.65} aria-hidden="true" />
              </div>

              <p className="about-company-left-content text-[clamp(17px,1.4vw,23px)] font-medium leading-[1.48] tracking-[-0.02em]">
                From pigments to specialty raw materials, we help businesses
                source the right products for their applications.
              </p>
            </div>

            <div className="about-company-left-content">
              <Link
                href={productsHref}
                className="group inline-flex max-w-full items-center justify-center gap-3 rounded-full bg-gold px-5 py-3.5 text-sm font-bold text-[#fff] transition-colors hover:bg-[#45B5FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D293D] sm:text-[15px]"
              >
                Explore Products
                <ArrowRight size={19} aria-hidden="true" className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-reduce:transition-none" />
              </Link>
            </div>
          </div>

          {/* Center: industrial supply photograph */}
          <div className={CARD + " about-warehouse-card group isolate min-h-[300px] bg-[#0D293D] sm:min-h-[340px] lg:min-h-[350px]"}>
            <div className="about-warehouse-media absolute inset-0 -z-10">
              <Image
                src={warehouseSrc}
                alt="Illustrative warehouse with stacked industrial material bags"
                fill
                unoptimized
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 40vw"
                className="object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071D30]/80 via-transparent to-transparent" />
            <p className="absolute inset-x-5 bottom-5 text-xl font-semibold tracking-tight text-white sm:inset-x-7 sm:bottom-7 sm:text-[23px]">
              Industrial supply
            </p>
          </div>

          {/* Right: three individually animated photo cards */}
          <div className={CARD + " about-collage-card flex flex-col justify-between bg-[#EAF6FF] p-5 sm:p-7 md:col-span-2 lg:col-span-1 lg:min-h-[350px] xl:p-8"}>
            <div className="relative mx-auto h-[clamp(190px,20vw,260px)] w-full max-w-[410px]">
              {collageImages.slice(0, 3).map((photo, index) => (
                <div
                  key={photo.src}
                  className={`about-company-photo absolute h-[65%] w-[37%] ${photo.position ?? COLLAGE[index].position}`}
                >
                  <div className={`group relative h-full w-full overflow-hidden rounded-[12px] border-[4px] border-white bg-[#DCECF8] shadow-[0_12px_22px_-9px_rgba(13,41,61,0.42)] ${photo.angle ?? COLLAGE[index].angle}`}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      unoptimized
                      sizes="(max-width: 767px) 38vw, (max-width: 1023px) 25vw, 175px"
                      className="object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-110 motion-reduce:transition-none"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="about-collage-copy mt-3">
              <h3 className="text-[clamp(21px,1.85vw,30px)] font-bold leading-[1.15] tracking-[-0.035em]">
                Materials for diverse industries.
              </h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-[#526575] sm:text-[17px]">
                Supporting your sourcing needs.
              </p>
            </div>
          </div>
        </div>

        {/* 03 — Animated statistics */}
        <dl className="about-company-stats mt-9 grid grid-cols-2 gap-y-7 text-center sm:mt-12 lg:mt-14 lg:grid-cols-4 lg:gap-y-0">
          {stats.map(({ value, suffix = "", label }, index) => (
            <div
              key={label}
              className={`flex min-w-0 flex-col px-2 sm:px-4 ${index % 2 === 1 ? "border-l border-[#D9E6F0]" : ""} ${index > 0 ? "lg:border-l lg:border-[#D9E6F0]" : ""}`}
            >
              <dt className="order-2 mt-2 text-[13px] font-medium leading-snug text-[#526575] sm:text-[15px] lg:text-[17px]">
                {label}
              </dt>
              <dd className="order-1 text-[clamp(36px,5vw,68px)] font-bold tabular-nums leading-[1.05] tracking-[-0.055em]">
                <span className="sr-only">{value}{suffix}</span>
                <span
                  aria-hidden="true"
                  data-about-counter={value}
                  data-suffix={suffix}
                >
                  {value}{suffix}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        {/* 04 — Additional company introduction below statistics */}
        <section
          aria-labelledby={storyHeadingId}
          className="about-company-story mt-10 grid gap-5 border-t border-[#D9E6F0] pt-8 sm:mt-12 sm:pt-10 lg:mt-14 lg:grid-cols-[0.95fr_1.65fr] lg:gap-12 lg:pt-12"
        >
          <div>
            <div className="about-company-story-reveal mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-[3px] w-9 shrink-0 rounded-full bg-[#0096FF]" />
              <span className="text-sm font-semibold text-[#0073C7]">About Our Company</span>
            </div>
            <h3
              id={storyHeadingId}
              className="about-company-story-reveal max-w-[480px] text-[clamp(28px,3.2vw,46px)] font-bold leading-[1.12] tracking-[-0.045em]"
            >
              Your trusted partner in{" "}
              <span className="text-[#0079CF]">industrial raw materials.</span>
            </h3>
          </div>

          <div className="space-y-4 text-[15px] leading-[1.75] text-[#526575] sm:text-[17px]">
            <p className="about-company-story-reveal">
              Aanya Enterprises is a supplier of industrial chemicals and raw
              materials, catering to diverse industries including paints,
              coatings, plastics, paper, printing inks, PVC and rubber. Our
              product portfolio includes Titanium Dioxide, Lithopone, Paraffin
              Wax, Optical Brightener, Calcium Carbonate, Barium Sulphate and
              Aluminium Powder.
            </p>
            <p className="about-company-story-reveal">
              With a focus on quality, consistent supply and customer
              satisfaction, we help businesses source suitable materials for
              their manufacturing requirements. Our warehousing capabilities,
              industry knowledge and customer-focused approach enable us to
              support businesses with their ongoing procurement needs and
              build long-term relationships.
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}
