"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FlaskConical,
  Layers3,
  Package,
  Factory,
  FileText,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    question: "What is Titanium Dioxide used for?",
    answer:
      "Titanium dioxide is a white pigment widely used in paints, plastics, paper, inks and coatings for its brightness, whiteness and opacity.",
    icon: FlaskConical,
  },
  {
    question: "What grades of Titanium Dioxide do you supply?",
    answer:
      "We offer rutile and anatase Titanium Dioxide grades for various industrial applications. Contact our team to discuss the grade best suited to your requirements.",
    icon: Layers3,
  },
  {
    question: "Can I enquire about bulk quantities?",
    answer:
      "Yes. Share your required product, grade, quantity and delivery location with our team so we can confirm availability, pricing and supply options.",
    icon: Package,
  },
  {
    question: "Which industries do you serve?",
    answer:
      "We cater to industries including paints, inks, washing powders, paper, PVC masterbatch, uPVC doors and windows, quartz and leather processing.",
    icon: Factory,
  },
  {
    question: "How can I request a quotation?",
    answer:
      "Contact us with your product requirements, quantity and delivery location. Our team can assist you with product selection, availability and a quotation.",
    icon: FileText,
  },
];

export default function FAQSection({
  imageSrc = "/faq2.webp",
  contactHref = "/contact",
}) {
  const sectionRef = useRef(null);
  const uid = useId();
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        });

        timeline
          .from(".faq-eyebrow-line", {
            scaleX: 0,
            duration: 0.55,
          })
          .from(".faq-eyebrow-text", {
            y: 12,
            autoAlpha: 0,
            duration: 0.5,
          }, "-=0.3")
          .from(".faq-heading", {
            yPercent: 115,
            duration: 0.9,
            ease: "power4.out",
          }, "-=0.25")
          .from(".faq-intro", {
            y: 18,
            autoAlpha: 0,
            duration: 0.65,
          }, "-=0.5")
          .from(".faq-panel", {
            y: 30,
            autoAlpha: 0,
            duration: 0.65,
          }, "-=0.35")
          .from(".faq-item", {
            y: 20,
            autoAlpha: 0,
            stagger: 0.07,
            duration: 0.5,
          }, "-=0.3")
          .fromTo(".faq-photo", {
            clipPath: "inset(0 100% 0 0)",
          }, {
            clipPath: "inset(0 0% 0 0)",
            duration: 1,
            ease: "power3.inOut",
          }, "-=0.8")
          .from(".faq-contact", {
            y: 16,
            autoAlpha: 0,
            duration: 0.55,
          }, "-=0.4");
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={`${uid}-heading`}
      className="overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">

        {/* Section header */}
        <div className="mb-8 grid items-end gap-4 lg:mb-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="faq-eyebrow-line h-[3px] w-9 origin-left rounded-full bg-[#B89B65] sm:w-14" />
              <span className="faq-eyebrow-text text-[13px] font-semibold text-[#8E6B35] sm:text-[16px]">
                Frequently Asked Questions
              </span>
            </div>
            <div className="overflow-hidden pb-1">
              <h2 id={`${uid}-heading`} className="faq-heading text-[clamp(32px,4vw,56px)] font-bold leading-[1.13] tracking-[-0.045em] text-[#302820]">
                Answers to Your Questions
              </h2>
            </div>
          </div>
          <p className="faq-intro max-w-[510px] text-[15px] leading-[1.65] text-[#4A423A] sm:text-[17px] lg:justify-self-end lg:pb-1">
            Find helpful information about our products, supply and order enquiries.
          </p>
        </div>

        {/* FAQ panel */}
        <div className="faq-panel grid items-stretch gap-5 rounded-[24px] bg-[#EDE5D8] p-3 sm:gap-6 sm:rounded-[30px] sm:p-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:p-7 xl:p-8">

          {/* Left: accordion */}
          <div className="flex min-w-0 flex-col gap-3">
            {FAQS.map((faq, index) => {
              const Icon = faq.icon;
              const isOpen = activeIndex === index;
              const buttonId = `${uid}-question-${index}`;
              const answerId = `${uid}-answer-${index}`;

              return (
                <div
                  key={faq.question}
                  className={`faq-item overflow-hidden rounded-[15px] transition-colors duration-300 sm:rounded-[18px] ${
                    isOpen
                      ? "bg-[#302820] text-white"
                      : "bg-[#F7F4EF] text-[#302820] hover:bg-[#FCFAF6]"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setActiveIndex((current) => current === index ? -1 : index)}
                      className="flex w-full items-center gap-3 px-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B89B65] sm:gap-4 sm:px-6 sm:py-5"
                    >
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.7}
                        className={`h-7 w-7 shrink-0 sm:h-9 sm:w-9 ${isOpen ? "text-[#D4B77D]" : "text-[#8E6B35]"}`}
                      />
                      <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug tracking-[-0.02em] sm:text-[18px] xl:text-[20px]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        strokeWidth={2}
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 motion-reduce:transition-none sm:h-6 sm:w-6 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </h3>

                  {/* Accessible smooth height transition without fixed heights */}
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-in-out motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="mx-4 border-t border-white/30 pb-5 pt-3 sm:mx-6 sm:pb-6 sm:pt-4">
                        <p className="text-[14px] leading-[1.7] text-[#F7F4EF] sm:text-[16px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: original product photograph and contact CTA */}
          <div className="relative flex min-w-0 flex-col overflow-hidden rounded-[18px] bg-[#302820] sm:rounded-[20px]">
            <div className="faq-photo group relative min-h-[290px] flex-1 overflow-hidden bg-[#DED3C3] sm:min-h-[340px] lg:min-h-[365px]">
              <Image
                unoptimized
                src="/faq2.webp"
                alt="Three industrial titanium dioxide bulk bags stored in a warehouse"
                fill
                sizes="(max-width: 1023px) 90vw, 45vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none"
              />
            </div>
            <div className="faq-contact flex flex-wrap items-center justify-between gap-4 bg-[#302820] px-4 py-4 sm:px-6 sm:py-5">
              <p className="text-[17px] font-semibold leading-tight text-white sm:text-[20px]">
                Need more information?
              </p>
              <Link
                href={contactHref}
                className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#B89B65] px-4 py-3 text-sm font-bold text-[#302820] transition-colors hover:bg-[#D0B983] sm:px-5 sm:text-[15px]"
              >
                Contact Us
                <ArrowUpRight aria-hidden="true" size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
