
"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ShieldCheck,
  UsersRound,
  Handshake,
  ArrowRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// GALLERY IMAGES
// ==========================================

const GALLERY = [
  {
    id: 1,
    image: "/slider1.jpg",
    alt: "Fine white industrial pigment",
    shape: "rounded-[20px]",
    height: "h-[115px] sm:h-[150px] xl:h-[180px]",
    offset: "mt-0",
  },
  {
    id: 2,
     image: "/slider2.jpg",
    alt: "High purity chemical powder",
    shape: "rounded-[28px]",
    height: "h-[100px] sm:h-[130px] xl:h-[155px]",
    offset: "mt-5 xl:mt-7",
  },
  {
    id: 3,
    image: "/slider3.jpg",
    alt: "Premium white pigment powder",
    shape: "rounded-full",
    height: "aspect-square",
    offset: "mt-0",
  },
  {
    id: 4,
     image: "/slider4.jpg",
    alt: "Industrial liquid coating",
    shape: "rounded-full",
    height: "aspect-square",
    offset: "mt-0",
  },
  {
    id: 5,
     image: "/slider1.jpg",
    alt: "White chemical powder in a bowl",
    shape: "rounded-full",
    height: "aspect-square",
    offset: "mt-0",
  },
  {
    id: 6,
     image: "/slider2.jpg",
    alt: "Industrial chemical bags in warehouse",
    shape: "rounded-[18px]",
    height: "h-[120px] sm:h-[155px] xl:h-[185px]",
    offset: "mt-0",
  },
  {
    id: 7,
    image: "/slider3.jpg",
    alt: "Industrial chemical jumbo bags",
    shape: "rounded-[18px]",
    height: "h-[120px] sm:h-[155px] xl:h-[185px]",
    offset: "mt-0",
  },
  {
    id: 8,
     image: "/slider4.jpg",
    alt: "Industrial white powder in wooden bowl",
    shape: "rounded-[18px]",
    height: "h-[120px] sm:h-[155px] xl:h-[185px]",
    offset: "mt-0",
  },
];

// ==========================================
// ABOUT FEATURES
// ==========================================

const FEATURES = [
  {
    title: "Consistent Quality",
    description: "As per industry standards",
    icon: ShieldCheck,
  },
  {
    title: "Trusted Supply",
    description: "For diverse industrial needs",
    icon: UsersRound,
  },
  {
    title: "Long-Term Partnership",
    description: "Built on trust and reliability",
    icon: Handshake,
  },
];

export default function AboutUs2() {
  const sectionRef = useRef(null);
  const galleryRef = useRef(null);
  const introRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const descriptionRef = useRef(null);

  // ==========================================
  // GSAP ANIMATIONS
  // ==========================================

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add(
        {
          desktop: "(min-width: 1024px)",
          mobile: "(max-width: 1023px)",
          reducedMotion: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions }) => {
          const { desktop, reducedMotion } = conditions;

          if (reducedMotion) return;

          // ==========================================
          // 01 — GALLERY ENTRANCE
          // ==========================================

          const galleryTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: galleryRef.current,
              start: "top 90%",
              once: true,
            },
          });

          galleryTimeline
            .from(".about-gallery-item", {
              y: desktop ? 90 : 35,
              opacity: 0,
              scale: 0.85,
              rotate: (index) =>
                desktop ? (index % 2 === 0 ? -5 : 5) : 0,
              duration: 1.1,
              stagger: {
                each: 0.09,
                from: "start",
              },
              ease: "power4.out",
            })
            .from(
              ".about-gallery-image",
              {
                scale: 1.35,
                duration: 1.5,
                stagger: 0.07,
                ease: "power3.out",
              },
              "-=1.5"
            );

          // ==========================================
          // 02 — GALLERY SCROLL PARALLAX
          // ==========================================

          if (desktop) {
            gsap.utils
              .toArray(".about-gallery-parallax")
              .forEach((element, index) => {
                gsap.to(element, {
                  y: index % 2 === 0 ? -25 : 20,
                  ease: "none",
                  scrollTrigger: {
                    trigger: galleryRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.5,
                  },
                });
              });
          }

          // ==========================================
          // 03 — INTRODUCTION REVEAL
          // ==========================================

          const introTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: introRef.current,
              start: "top 88%",
              once: true,
            },
          });

          introTimeline
            .from(".about-intro-line", {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.8,
              ease: "power3.out",
            })
            .from(
              ".about-intro-label",
              {
                opacity: 0,
                x: 30,
                duration: 0.7,
                ease: "power3.out",
              },
              "-=0.5"
            )
            .from(
              ".about-intro-text",
              {
                opacity: 0,
                y: 30,
                duration: 0.9,
                ease: "power3.out",
              },
              "-=0.35"
            );

          // ==========================================
          // 04 — HEADING AND FEATURES
          // ==========================================

          const contentTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 85%",
              once: true,
            },
          });

          contentTimeline
            .from(".about-heading-line", {
              yPercent: 115,
              rotate: 2,
              duration: 1.15,
              stagger: 0.13,
              ease: "power4.out",
            })
            .from(
              ".about-feature-item",
              {
                opacity: 0,
                x: -35,
                duration: 0.8,
                stagger: 0.16,
                ease: "power3.out",
              },
              "-=0.55"
            )
            .from(
              ".about-feature-icon",
              {
                scale: 0.4,
                rotate: -25,
                duration: 0.75,
                stagger: 0.16,
                ease: "back.out(1.7)",
              },
              "-=1"
            );

          // ==========================================
          // 05 — MAIN IMAGE REVEAL
          // ==========================================

          const imageTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top 85%",
              once: true,
            },
          });

          imageTimeline
            .from(".about-main-image-wrapper", {
              clipPath: "inset(100% 0% 0% 0% round 24px)",
              y: 50,
              duration: 1.5,
              ease: "power4.out",
            })
            .from(
              ".about-main-image",
              {
                scale: 1.3,
                duration: 1.8,
                ease: "power3.out",
              },
              "-=1.4"
            );

          // ==========================================
          // 06 — MAIN IMAGE PARALLAX
          // ==========================================

          if (desktop) {
            gsap.fromTo(
              ".about-main-parallax",
              {
                yPercent: -6,
              },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: imageRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.5,
                },
              }
            );
          }

          // ==========================================
          // 07 — RIGHT DESCRIPTION
          // ==========================================

          const descriptionTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: descriptionRef.current,
              start: "top 85%",
              once: true,
            },
          });

          descriptionTimeline
            .from(".about-description-text", {
              opacity: 0,
              y: 35,
              duration: 0.9,
              stagger: 0.2,
              ease: "power3.out",
            })
            .from(
              ".about-cta",
              {
                opacity: 0,
                y: 25,
                scale: 0.95,
                duration: 0.8,
                ease: "power3.out",
              },
              "-=0.4"
            );

          // ==========================================
          // 08 — DECORATIVE POWDER ANIMATION
          // ==========================================

          gsap.from(".about-powder-decoration", {
            opacity: 0,
            x: 100,
            y: 60,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 75%",
              once: true,
            },
          });

          if (desktop) {
            gsap.to(".about-decoration-parallax", {
              y: -45,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 2,
              },
            });
          }
        }
      );
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden bg-[#F7F4EF] pb-14 pt-6 sm:pb-20 sm:pt-8 lg:pb-24"
    >
      {/* ==========================================
          BOTTOM RIGHT DECORATION
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="about-decoration-parallax absolute -bottom-20 -right-20 hidden h-[350px] w-[650px] lg:block">

          <div className="about-powder-decoration relative h-full w-full">

            {/* Gold Curved Shape */}

            <svg
              viewBox="0 0 650 350"
              fill="none"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
            >
              <path
                d="M650 25C450 -45 320 100 230 165C145 225 75 270 0 350H650V25Z"
                fill="#EDE5D8"
              />

              <path
                d="M650 25C500 -25 390 40 295 125C415 40 515 10 650 65V25Z"
                fill="#B89B65"
                opacity="0.8"
              />
            </svg>

            {/* Powder PNG */}

          <div className="absolute bottom-10 right-40 flex w-[590px] flex-col items-end text-right">

  <span className=" lora text-[90px] font-bold leading-[0.85] tracking-[-0.07em] text-[#B89B65]">
    No.1
  </span>

  <span className="mt-2 font- text-[76px] font-semibold leading-none tracking-[-0.05em] text-[#302820]">
    Supplier
  </span>

  <span className="my-3 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#8E6B35]">
    Of Industrial Chemicals
  </span>

</div>
          </div>
        </div>
      </div>

      {/* ==========================================
          UPPER IMAGE GALLERY
      ========================================== */}

      <div
        ref={galleryRef}
        className="mx-auto max-w-[1700px] px-4 sm:px-6 lg:px-7"
      >
        <div className="grid grid-cols-4 items-start gap-2.5 sm:gap-3 lg:grid-cols-8 xl:gap-3.5">

          {GALLERY.map((item) => (
            <div
              key={item.id}
              className={`about-gallery-parallax min-w-0 ${item.offset}`}
            >
              <div
                className={`about-gallery-item group relative w-full overflow-hidden bg-[#EDE5D8] ${item.shape} ${item.height}`}
              >
                <Image
                  unoptimized
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1023px) 25vw, 13vw"
                  className="about-gallery-image object-cover"
                />

                {/* Hover Zoom Layer */}

                <div className="absolute inset-0 bg-[#302820]/0 transition-colors duration-500 group-hover:bg-[#302820]/10" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ==========================================
          ABOUT CONTENT CONTAINER
      ========================================== */}

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-[60px]">

        {/* ==========================================
            COMPANY INTRODUCTION
        ========================================== */}

        <div
          ref={introRef}
          className="mb-10 mt-10 max-w-[590px] sm:mb-14 sm:mt-12 lg:mb-16 lg:mt-14"
        >
          <div className="mb-4 flex items-center gap-4">

            <span className="about-intro-line h-[4px] w-10 shrink-0 rounded-full bg-[#B89B65] sm:w-[58px]" />

            <span className="about-intro-label text-[12px] font-bold uppercase tracking-[0.24em] text-[#8E6B35] sm:text-[15px]">
              Aanya Enterprises
            </span>

          </div>

          <p className="about-intro-text text-[16px] leading-[1.6] text-[#4A423A] sm:text-[19px] xl:text-[21px]">
            We don&apos;t just supply industrial chemicals;
            we deliver consistent quality, reliable sourcing,
            and long-term value to industries across India.
          </p>
        </div>

        {/* ==========================================
            THREE COLUMN ABOUT SECTION
        ========================================== */}

        <div className="grid items-start gap-9 lg:grid-cols-[1.08fr_0.86fr_1.26fr] lg:gap-7 xl:gap-12">

          {/* ==========================================
              LEFT COLUMN — HEADING AND FEATURES
          ========================================== */}

          <div ref={contentRef}>

            <h2
              id="about-heading"
              className=" text-[38px]  font-semibold leading-[1.06] tracking-[-0.045em] text-[#302820] sm:text-[48px] lg:text-[clamp(30px,3.35vw,62px)]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="about-heading-line block">
                  About Us &amp;
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span className="about-heading-line block">
                  Our Commitment
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span className="about-heading-line block">
                  to Quality
                </span>
              </span>
            </h2>

            {/* Feature List */}

            <div className="mt-8 space-y-5 sm:mt-10 xl:space-y-6">

              {FEATURES.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="about-feature-item group flex items-center gap-4 xl:gap-7"
                  >
                    {/* Feature Icon */}

                    <div className="about-feature-icon relative flex h-[60px] w-[66px] shrink-0 items-center justify-center overflow-hidden rounded-[17px] bg-[#EDE5D8]/75 text-[#8E6B35] transition-colors duration-500 group-hover:bg-[#302820] group-hover:text-[#B89B65] xl:h-[70px] xl:w-[85px]">

                      <Icon
                        strokeWidth={1.65}
                        className="h-8 w-8 transition-transform duration-500 group-hover:scale-110 xl:h-11 xl:w-11"
                      />

                    </div>

                    {/* Feature Content */}

                    <div className="min-w-0">

                      <h3 className="text-[17px] font-bold leading-tight tracking-[-0.025em] text-[#302820] xl:text-[23px]">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-[13px] leading-relaxed text-[#4A423A] sm:text-[15px] xl:text-[18px]">
                        {feature.description}
                      </p>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ==========================================
              CENTER COLUMN — INDUSTRIAL IMAGE
          ========================================== */}

          <div
            ref={imageRef}
            className="relative mx-auto w-full max-w-[550px] lg:max-w-none"
          >
            <div className="about-main-image-wrapper group relative aspect-[0.85] overflow-hidden rounded-[24px] bg-[#EDE5D8] sm:aspect-[1.1] lg:aspect-[0.77]">

              {/* Separate Parallax Layer */}

              <div className="about-main-parallax absolute -inset-y-[8%] inset-x-0">

                <div className="about-main-image relative h-full w-full">

                  <Image
                    src="/about2.webp"
                    unoptimized
                    alt="Industrial chemical processing facility"
                    fill
                    sizes="(max-width: 1023px) 90vw, 28vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />

                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#302820]/10 to-transparent" />

            </div>
          </div>

          {/* ==========================================
              RIGHT COLUMN — DESCRIPTION
          ========================================== */}

          <div
            ref={descriptionRef}
            className="relative lg:pt-1"
          >
            <div className="space-y-5 text-[16px] leading-[1.65] text-[#4A423A] sm:text-[18px] lg:text-[clamp(14px,1.35vw,21px)]">

              <p className="about-description-text">
                Aanya Enterprises is a trusted supplier of
                Titanium Dioxide, Lithopone and other industrial
                chemicals, catering to a wide range of industries
                such as paints, plastics, inks, coatings,
                rubber and more.
              </p>

              <p className="about-description-text">
                With a strong focus on quality, timely supply
                and customer satisfaction, we source from
                reputed global manufacturers and ensure
                products that meet industry standards and
                application requirements.
              </p>

            </div>

            {/* ==========================================
                CTA BUTTON
            ========================================== */}

            <div className="about-cta mt-7 sm:mt-9">

              <Link
                href="/about"
                className="group relative inline-flex items-center justify-center gap-4 overflow-hidden rounded-[13px] bg-[#B89B65] px-6 py-3.5 text-[15px] font-bold text-[#302820] transition-all duration-500 hover:-translate-y-1 hover:bg-[#302820] hover:text-white hover:shadow-[0_12px_30px_rgba(48,40,32,0.18)] sm:px-7 sm:py-4 xl:text-[18px]"
              >
                {/* Animated Shine */}

                <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 group-hover:left-[150%]" />

                <span className="relative">
                  Know More About Us
                </span>

                <ArrowRight
                  size={22}
                  strokeWidth={1.7}
                  className="relative shrink-0 transition-transform duration-500 group-hover:translate-x-1.5"
                />

              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
