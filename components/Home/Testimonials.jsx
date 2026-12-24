"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Demo testimonials — replace with genuine client feedback.
const TESTIMONIALS = [
  {
    id: 1,
    name: "Rahul Sharma",
    designation: "Procurement Head",
    image: "/client-1.webp",
    rating: 5,
    review:
      "Excellent quality and professional service. Aanya Enterprises has been our trusted supplier for TiO₂.",
  },
  {
    id: 2,
    name: "Priya Mehta",
    designation: "Operations Manager",
     image: "/client-2.webp",
    rating: 5,
    review:
      "Reliable supply, consistent quality and great support. Highly recommended for industrial needs.",
  },
  {
    id: 3,
    name: "Amit Verma",
    designation: "Supply Chain Manager",
     image: "/client-1.webp",
    rating: 5,
    review:
      "A professional and dependable partner for our chemical requirements. Timely delivery and excellent responsiveness.",
  },
  {
    id: 4,
    name: "Neha Kapoor",
    designation: "Business Director",
  image: "/client-2.webp",    rating: 5,
    review:
      "Top-notch product quality and support. Aanya Enterprises always delivers as promised.",
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);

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

        tl.from(".testimonial-line", {
          scaleX: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
        })

          .from(
            ".testimonial-eyebrow",
            {
              opacity: 0,
              y: 15,
              duration: 0.6,
              ease: "power3.out",
            },
            "-=0.5"
          )

          .from(
            ".testimonial-heading-line",
            {
              yPercent: 115,
              duration: 1,
              stagger: 0.12,
              ease: "power4.out",
            },
            "-=0.3"
          )

          .from(
            ".testimonial-description",
            {
              opacity: 0,
              y: 25,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.6"
          )

          .from(
            ".testimonial-product",
            {
              opacity: 0,
              y: 50,
              scale: 0.95,
              duration: 1.2,
              ease: "power3.out",
            },
            "-=0.5"
          )

          .from(
            ".testimonial-card",
            {
              opacity: 0,
              y: 55,
              duration: 0.9,
              stagger: 0.15,
              ease: "power3.out",
            },
            "-=1"
          )

          .from(
            ".testimonial-stars",
            {
              opacity: 0,
              y: 8,
              duration: 0.5,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.7"
          );

        // Subtle product image parallax
        gsap.to(".testimonial-product-image", {
          y: -25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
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
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-[#F7F4EF] py-6 sm:py-12"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">

        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 ">

          {/* ==========================================
              LEFT SIDE
          ========================================== */}

          <div>

            {/* Eyebrow */}

            <div className="mb-5 flex items-center gap-3">

              <span className="testimonial-line h-[2px] w-10 origin-right bg-[#B89B65] sm:w-14" />

              <span className="testimonial-eyebrow text-sm font-semibold tracking-wide text-[#8E6B35] sm:text-lg">
                Testimonials
              </span>

              <span className="testimonial-line h-[2px] w-10 origin-left bg-[#B89B65] sm:w-14" />

            </div>

            {/* Main Heading */}

            <h2
              id="testimonials-heading"
              className="font-serif text-[36px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#302820] sm:text-[46px] lg:text-[48px] xl:text-[60px]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="testimonial-heading-line block">
                  Trusted by industry
                </span>
              </span>

              <span className="block overflow-hidden pb-2">
                <span className="testimonial-heading-line block">
                  professionals
                </span>
              </span>
            </h2>

            {/* Description */}

            <p className="testimonial-description mt-4 max-w-[540px] text-[15px] leading-[1.8] text-[#655B50] sm:text-[17px] lg:text-[19px]">
              Our clients value our commitment to quality,
              reliability and timely service.
            </p>

            {/* Transparent Product Image */}

            <div className="testimonial-product relative mx-auto mt-7 aspect-square w-full h-[600px] lg:mx-0 lg:mt-9">

              <Image
                unoptimized
                src="/testi2.webp"
                alt="Titanium dioxide powder and industrial chemical products supplied by Aanya Enterprises"
                fill
                sizes="(max-width: 1024px) 90vw, 540px"
                className="testimonial-product-image object-contain"
              />

            </div>

          </div>

          {/* ==========================================
              RIGHT SIDE — TESTIMONIAL CARDS
          ========================================== */}

          <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:pt-10 xl:gap-6">

            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="testimonial-card group flex flex-col overflow-hidden rounded-[20px] border border-[#DED3C3] bg-[#FAF8F4] transition-[border-color,box-shadow] duration-500 hover:border-[#B89B65] hover:shadow-[0_12px_35px_-20px_rgba(48,40,32,0.25)]"
              >

                {/* Review Content */}

                <div className="flex flex-1 flex-col p-6 xl:p-7">

                  {/* Star Rating */}

                  <div
                    aria-label={`${item.rating} out of 5 stars`}
                    className="testimonial-stars mb-5 flex items-center gap-1"
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        aria-hidden="true"
                        strokeWidth={1.3}
                        className={`h-[19px] w-[19px] ${
                          index < item.rating
                            ? "fill-[#B89B65] text-[#B89B65]"
                            : "fill-transparent text-[#D8CDBD]"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Testimonial Text */}

                  <blockquote className="text-[15px] font-medium leading-[1.75] text-[#302820] sm:text-[16px] xl:text-[18px]">
                    &ldquo;{item.review}&rdquo;
                  </blockquote>

                </div>

                {/* ==========================================
                    CLIENT INFORMATION
                ========================================== */}

                <div className="flex items-center gap-4 bg-[#EFE8DD]/60 px-6 py-5 xl:px-7">

                  {/* Client Profile Image */}

                  <div className="relative h-[54px] w-[54px] shrink-0 overflow-hidden rounded-full border border-[#D8C7AC] bg-[#E5DACC] sm:h-[60px] sm:w-[60px]">

                    <Image
                      unoptimized
                      src={item.image}
                      alt=""
                      fill
                      sizes="60px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                  </div>

                  {/* Client Details */}

                  <div className="min-w-0">

                    <h3 className="text-[15px] font-semibold leading-tight text-[#302820] xl:text-[17px]">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-[12px] leading-relaxed text-[#655B50] xl:text-[14px]">
                      {item.designation}
                    </p>

                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}