"use client";

import { useId, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ClipboardList,
  FlaskConical,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: "01",
    title: "Requirement Assessment",
    description:
      "Understand your application, grade and quantity requirements.",
    icon: ClipboardList,
    offset: 20,
  },
  {
    number: "02",
    title: "Grade Selection",
    description:
      "Identify suitable rutile or anatase titanium dioxide grades.",
    icon: FlaskConical,
    offset: 140,
  },
  {
    number: "03",
    title: "Product Sourcing",
    description:
      "Source materials according to your agreed specifications.",
    icon: PackageCheck,
    offset: 180,
  },
  {
    number: "04",
    title: "Quality Verification",
    description:
      "Review product specifications and quality documentation.",
    icon: ShieldCheck,
    offset: 140,
  },
  {
    number: "05",
    title: "Supply & Delivery",
    description:
      "Coordinate order dispatch and delivery to your location.",
    icon: Truck,
    offset: 20,
  },
];

const CURVE = "M 100 20 Q 500 340 900 20";

export default function OurProcess() {
  const sectionRef = useRef(null);
  const maskRef = useRef(null);

  const id = useId();
  const maskId = `process-mask-${id.replace(
    /[^a-zA-Z0-9_-]/g,
    ""
  )}`;

  const headingId = `process-heading-${id}`;

  // ================= GSAP ANIMATIONS =================

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px)",
        motionOK: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktop, motionOK } = context.conditions;

        if (!motionOK) return;

        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        // Heading animation
        tl.from(".process-heading", {
          y: 30,
          autoAlpha: 0,
          duration: 0.75,
        });

        // Animated curved connector
        if (desktop && maskRef.current) {
          const length = maskRef.current.getTotalLength();

          tl.fromTo(
            maskRef.current,
            {
              strokeDasharray: length,
              strokeDashoffset: length,
            },
            {
              strokeDashoffset: 0,
              duration: 1.6,
              ease: "power2.inOut",
            },
            "-=0.35"
          ).from(
            ".process-dot",
            {
              scale: 0,
              autoAlpha: 0,
              duration: 0.35,
              stagger: 0.13,
            },
            "-=1.05"
          );
        }

        // Sequential process animation
        tl.from(
          ".process-step-content",
          {
            y: 28,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.15,
          },
          desktop ? "-=0.65" : "-=0.25"
        );
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-[4%]">
        <div className="relative lg:grid">

          {/* ================= HEADING ================= */}

          <div className="process-heading relative z-10 mx-auto mb-10 max-w-[480px] self-start text-center lg:col-start-1 lg:row-start-1 lg:mb-0 lg:pt-1">

            <div className="mb-3 flex items-center justify-center gap-2.5">

              <span className="h-px w-7 bg-[#B89B65]" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B7245]">
                Our Process
              </span>

              <span className="h-px w-7 bg-[#B89B65]" />

            </div>

            <h2
              id={headingId}
              className="text-[clamp(32px,3.5vw,48px)] font-bold leading-[1.08] tracking-[-0.045em] text-[#302820]"
            >
              From Requirement

              <span className="block text-[#9B804D]">
                to Delivery
              </span>
            </h2>

          </div>

          {/* ================= CURVED DOTTED LINE ================= */}

          <svg
            aria-hidden="true"
            viewBox="0 0 1000 210"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-[210px] w-full lg:block"
          >
            <defs>
              <mask
                id={maskId}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="1000"
                height="210"
              >
                <path
                  ref={maskRef}
                  d={CURVE}
                  fill="none"
                  stroke="white"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
              </mask>
            </defs>

            <path
              d={CURVE}
              fill="none"
              stroke="#B89B65"
              strokeWidth="1.6"
              strokeDasharray="5 6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              mask={`url(#${maskId})`}
            />
          </svg>

          {/* ================= PROCESS STEPS ================= */}

          <ol className="relative grid grid-cols-1 gap-8 lg:col-start-1 lg:row-start-1 lg:grid-cols-5 lg:gap-0">

            {STEPS.map((step) => {
              const Icon = step.icon;

              return (
                <li
                  key={step.number}
                  style={{
                    "--step-offset": `${step.offset - 7}px`,
                  }}
                  className="min-w-0 lg:px-2.5 lg:pt-[var(--step-offset)] xl:px-4"
                >

                  {/* Golden connector point */}
                  <span
                    aria-hidden="true"
                    className="process-dot relative mx-auto mb-6 hidden h-3.5 w-3.5 rounded-full border-[3px] border-white bg-[#B89B65] ring-1 ring-[#B89B65] lg:block"
                  />

                  <div className="process-step-content group grid grid-cols-[86px_minmax(0,1fr)] items-start gap-5 rounded-2xl border border-[#EDE5D8] p-4 sm:grid-cols-[104px_minmax(0,1fr)] sm:p-5 lg:flex lg:flex-col lg:items-center lg:gap-5 lg:rounded-none lg:border-0 lg:p-0 lg:text-center">

                    {/* Icon box */}
                    <div className="flex h-[86px] w-[86px] shrink-0 items-center justify-center rounded-xl border border-[#D9C9AD] bg-[#F7F4EF] text-[#9B804D] shadow-[3px_4px_0_#EDE5D8] transition-all duration-300 group-hover:border-[#B89B65] group-hover:bg-[#EDE5D8] motion-safe:group-hover:-translate-y-1 sm:h-[100px] sm:w-[104px] lg:h-[116px] lg:w-[132px]">

                      <Icon
                        aria-hidden="true"
                        className="h-10 w-10 lg:h-12 lg:w-12"
                        strokeWidth={1.45}
                      />

                    </div>

                    {/* Text content */}
                    <div className="min-w-0">

                      <div className="mb-2 flex items-baseline gap-2 lg:justify-center">

                        <span className="shrink-0 text-[15px] font-bold text-[#8B7245]">
                          {step.number}.
                        </span>

                        <h3 className="text-[17px] font-bold leading-tight tracking-tight text-[#302820] xl:text-[19px]">
                          {step.title}
                        </h3>

                      </div>

                      <p className="max-w-[360px] text-[14px] leading-[1.7] text-[#655C51] lg:mx-auto lg:max-w-[240px]">
                        {step.description}
                      </p>

                    </div>
                  </div>

                </li>
              );
            })}

          </ol>
        </div>
      </div>
    </section>
  );
}