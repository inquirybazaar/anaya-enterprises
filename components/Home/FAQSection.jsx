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
    answer: "Titanium dioxide is a white pigment widely used in paints, plastics, paper, inks and coatings for its brightness, whiteness and opacity.",
    icon: FlaskConical,
  },
  {
    question: "What grades of Titanium Dioxide do you supply?",
    answer: "We offer rutile and anatase Titanium Dioxide grades for various industrial applications. Contact our team to discuss the grade best suited to your requirements.",
    icon: Layers3,
  },
  {
    question: "Can I enquire about bulk quantities?",
    answer: "Yes. Share your required product, grade, quantity and delivery location with our team so we can confirm availability, pricing and supply options.",
    icon: Package,
  },
  {
    question: "Which industries do you serve?",
    answer: "We cater to industries including paints, inks, washing powders, paper, PVC masterbatch, uPVC doors and windows, quartz and leather processing.",
    icon: Factory,
  },
  {
    question: "How can I request a quotation?",
    answer: "Contact us with your product requirements, quantity and delivery location. Our team can assist you with product selection, availability and a quotation.",
    icon: FileText,
  },
];

// Deterministic particle sizes keep server and client markup identical.
const PARTICLES = Array.from({ length: 32 }, (_, index) => ({
  id: index,
  size: [1.5, 2, 2.5, 3, 1.8, 2.2][index % 6],
}));

function PowderVisual({ imageSrc, contactHref }) {
  const stageRef = useRef(null);
  const powderRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const stage = stageRef.current;
      const powder = powderRef.current;
      if (!stage || !powder) return;

      const particles = Array.from(stage.querySelectorAll("[data-powder-particle]"));

      // Calculate the top of the rendered powder image, not the image box.
      // This keeps the falling particles aligned with the mound on resize.
      const landingY = () => {
        const imageHeight = Math.min(powder.clientHeight, powder.clientWidth * (770 / 1347));
        return Math.max(20, powder.offsetTop + powder.clientHeight - imageHeight + imageHeight * 0.035);
      };

      const streams = particles.map((particle, index) => {
        const duration = gsap.utils.random(0.95, 1.55);
        const startX = gsap.utils.random(-10, 10);
        const endX = startX + gsap.utils.random(-14, 14);
        const opacity = gsap.utils.random(0.55, 0.95);

        const tl = gsap.timeline({ paused: true, repeat: -1, repeatRefresh: true });

        // Move downwards with a little natural sideways drift.
        tl.fromTo(particle,
          { x: startX, y: -8, scale: gsap.utils.random(0.7, 1.1), opacity: 0 },
          { x: endX, y: landingY, duration, ease: "power1.in" },
          0
        )
          .to(particle, { opacity, duration: 0.15, ease: "none" }, 0)
          .to(particle, { opacity: 0, duration: 0.2, ease: "power1.in" }, duration - 0.2);

        // Offset the loops so the stream is continuous, not a burst.
        tl.progress((index * 0.618) % 1).pause();
        return tl;
      });

      const syncPlayback = (active) => {
        streams.forEach((timeline) => active ? timeline.resume() : timeline.pause());
      };

      const visibilityTrigger = ScrollTrigger.create({
        trigger: stage,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => syncPlayback(self.isActive),
      });

      syncPlayback(visibilityTrigger.isActive);

      return () => {
        visibilityTrigger.kill();
        streams.forEach((timeline) => timeline.kill());
      };
    }, stageRef);

    return () => mm.revert();
  }, [imageSrc]);

  return (
    <div className="relative flex min-w-0 flex-col overflow-hidden rounded-[18px] bg-[#0874BA] sm:rounded-[20px]">
      {/* The stage contains the actual transparent powder and animated dust. */}
      <div
        ref={stageRef}
        className="faq-photo relative isolate min-h-[290px] flex-1 overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#219CE0_0%,#0874BA_55%,#0564A5_100%)] sm:min-h-[340px] lg:min-h-[365px]"
      >
        {/* Soft wave decoration */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-[20%] top-[10%] -z-10 h-[90%] w-[140%] -rotate-6 rounded-[50%] bg-[#005E9D]/20" />

        {/* Original transparent powder image, anchored near the bottom. */}
        <div ref={powderRef} className="pointer-events-none absolute inset-x-[5%] bottom-[5%] h-[65%]">
          <Image
            src={imageSrc}
            unoptimized
            alt="A mound of white titanium dioxide powder"
            fill
            sizes="(max-width: 1023px) 90vw, 45vw"
            className="object-contain object-bottom drop-shadow-[0_14px_16px_rgba(0,55,100,0.16)]"
          />
        </div>

        {/* Fine powder particles fall in a narrow stream onto the mound. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {PARTICLES.map(({ id, size }) => (
            <span
              key={id}
              data-powder-particle
              className="absolute left-[53%] top-0 rounded-full bg-white opacity-0"
              style={{ width: size, height: size }}
            />
          ))}
        </div>
      </div>

      {/* Contact bar */}
      <div className="faq-contact flex flex-wrap items-center justify-between gap-4 bg-[#005F9E] px-4 py-4 sm:px-6 sm:py-5">
        <p className="text-[17px] font-semibold leading-tight text-white sm:text-[20px]">
          Need more information?
        </p>
        <Link
          href={contactHref}
          className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-bold text-[#0D293D] transition-colors hover:bg-[#D9F1FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-5 sm:text-[15px]"
        >
          Contact Us
          <ArrowUpRight aria-hidden="true" size={17} className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}

export default function FAQSection({ imageSrc = "/download.webp", contactHref = "/contact" }) {
  const sectionRef = useRef(null);
  const uid = useId();
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
        defaults: { ease: "power3.out" },
      });

      timeline
        .from(".faq-eyebrow-line", { scaleX: 0, duration: 0.55 })
        .from(".faq-eyebrow-text", { y: 12, autoAlpha: 0, duration: 0.5 }, "-=0.3")
        .from(".faq-heading", { yPercent: 115, duration: 0.9, ease: "power4.out" }, "-=0.25")
        .from(".faq-intro", { y: 18, autoAlpha: 0, duration: 0.65 }, "-=0.5")
        .from(".faq-panel", { y: 30, autoAlpha: 0, duration: 0.65 }, "-=0.35")
        .from(".faq-item", { y: 20, autoAlpha: 0, stagger: 0.07, duration: 0.5 }, "-=0.3")
        .fromTo(".faq-photo", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "power3.inOut" }, "-=0.8")
        .from(".faq-contact", { y: 16, autoAlpha: 0, duration: 0.55 }, "-=0.4");
    }, sectionRef);

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby={`${uid}-heading`} className="overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="mb-8 grid items-end gap-4 lg:mb-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="faq-eyebrow-line h-[3px] w-9 origin-left rounded-full bg-gold sm:w-14" />
              <span className="faq-eyebrow-text text-[13px] font-semibold text-gold-dark sm:text-[16px]">Frequently Asked Questions</span>
            </div>
            <div className="overflow-hidden pb-1">
              <h2 id={`${uid}-heading`} className="faq-heading text-[clamp(32px,4vw,56px)] font-bold leading-[1.13] tracking-[-0.045em] text-ink">Answers to Your Questions</h2>
            </div>
          </div>
          <p className="faq-intro max-w-[510px] text-[15px] leading-[1.65] text-muted sm:text-[17px] lg:justify-self-end lg:pb-1">Find helpful information about our products, supply and order enquiries.</p>
        </div>

        <div className="faq-panel grid items-stretch gap-5 rounded-[24px] bg-soft p-3 sm:gap-6 sm:rounded-[30px] sm:p-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:p-7 xl:p-8">
          {/* Left: original accordion */}
          <div className="flex min-w-0 flex-col gap-3">
            {FAQS.map((faq, index) => {
              const Icon = faq.icon;
              const isOpen = activeIndex === index;
              const buttonId = `${uid}-question-${index}`;
              const answerId = `${uid}-answer-${index}`;

              return (
                <div key={faq.question} className={`faq-item overflow-hidden rounded-[15px] transition-colors duration-300 sm:rounded-[18px] ${isOpen ? "bg-gold/80 text-white" : "bg-surface text-ink hover:bg-white"}`}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setActiveIndex((current) => current === index ? -1 : index)}
                      className="flex w-full items-center gap-3 px-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:gap-4 sm:px-6 sm:py-5"
                    >
                      <Icon aria-hidden="true" strokeWidth={1.7} className={`h-7 w-7 shrink-0 sm:h-9 sm:w-9 ${isOpen ? "text-white" : "text-primary-dark"}`} />
                      <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug tracking-[-0.02em] sm:text-[18px] xl:text-[20px]">{faq.question}</span>
                      <ChevronDown aria-hidden="true" strokeWidth={2} className={`h-5 w-5 shrink-0 transition-transform duration-300 motion-reduce:transition-none sm:h-6 sm:w-6 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  </h3>
                  <div id={answerId} role="region" aria-labelledby={buttonId} aria-hidden={!isOpen} className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-in-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="min-h-0 overflow-hidden">
                      <div className="mx-4 border-t border-white/30 pb-5 pt-3 sm:mx-6 sm:pb-6 sm:pt-4">
                        <p className="text-[14px] leading-[1.7] text-white sm:text-[16px]">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: animated powder visual and contact CTA */}
          <PowderVisual imageSrc={imageSrc} contactHref={contactHref} />
        </div>
      </div>
    </section>
  );
}
