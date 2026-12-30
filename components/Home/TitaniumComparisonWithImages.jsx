"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// ================= PRODUCT DATA =================

const GRADES = [
  {
    id: "rutile",
    name: "Rutile",
    product: "Titanium Dioxide Rutile",

    description:
      "The choice for outdoor applications and high coverage.",

    image: "/rutile.webp",
    imageAlt: "Illustrative titanium dioxide rutile product bag",

    dark: true,

    features: [
      {
        label: "Hiding",
        value: "Higher hiding power and opacity.",
      },
      {
        label: "Outdoors",
        value: "Better resistance to weathering.",
      },
      {
        label: "Best for",
        value: "Paint, plastics, masterbatch, uPVC",
      },
    ],
  },

  {
    id: "anatase",
    name: "Anatase",
    product: "Titanium Dioxide Anatase",

    description:
      "A suitable choice for many indoor applications.",

    image: "/anatse.webp",
    imageAlt: "Illustrative titanium dioxide anatase product bag",

    dark: false,

    features: [
      {
        label: "Hiding",
        value: "Good hiding power, though lower than rutile.",
      },
      {
        label: "Particle",
        value: "Suitable for paper and fibre applications.",
      },
      {
        label: "Best for",
        value: "Paper, fibre, indoor use",
      },
    ],
  },
];

// ================= INDIVIDUAL PRODUCT CARD =================

function GradePanel({
  grade,
  active,
  onHover,
  onFocus,
  quoteHref,
}) {
  const {
    id,
    name,
    description,
    image,
    imageAlt,
    dark,
    features,
  } = grade;

  return (
    <article
      onPointerEnter={(event) => {
        if (
          event.pointerType === "mouse" ||
          event.pointerType === "pen"
        ) {
          onHover(id);
        }
      }}

      onFocusCapture={() => onFocus(id)}

      className={`
        isolate
        flex min-w-0 flex-col
        gap-6 overflow-hidden rounded-[24px]
        p-5 sm:p-8

        lg:min-h-[500px]
        lg:p-[clamp(24px,3vw,44px)]

        motion-safe:transition-[flex-grow]
        motion-safe:duration-700
        motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]

        ${
          active
            ? "lg:flex-[1.5_1_0%]"
            : "lg:flex-[1_1_0%]"
        }

        ${
          dark
            ? "bg-[#0D293D] text-white"
            : "bg-[#E1F3FE] text-[#0D293D]"
        }
      `}
    >

      {/* ================= TOP CONTENT ================= */}

      <div className="flex items-center justify-between gap-3 sm:gap-5">

        {/* Product title and description */}

        <div className="min-w-0">

          <h3 className="text-[clamp(36px,4.2vw,64px)] font-bold leading-none tracking-[-0.05em]">
            {name}

            <span
              className={`
                grid
                motion-safe:transition-all
                motion-safe:duration-500
                [@media(hover:none)]:grid-rows-[1fr]
                [@media(hover:none)]:opacity-100
              `}
            >
              <span className="overflow-hidden">
                <span className="block pt-2 text-[clamp(18px,1.8vw,26px)] font-semibold leading-tight tracking-[-0.02em]">
                  Titanium Dioxide
                </span>
              </span>
            </span>
          </h3>

          <p
            className={`
              mt-3 max-w-[330px]
              text-[14px] leading-[1.65]
              sm:text-[16px]

              ${
                dark
                  ? "text-[#EDF6FC]"
                  : "text-[#26465A]"
              }
            `}
          >
            {description}
          </p>

        </div>

        {/* ================= PRODUCT IMAGE ================= */}

        <div
          className={`
            relative aspect-[4/5]
            w-[96px] shrink-0

            sm:w-[155px]
            lg:w-[clamp(104px,12vw,180px)]

            motion-safe:transition-transform
            motion-safe:duration-700
            motion-safe:ease-out

            ${
              active
                ? "motion-safe:lg:scale-120"
                : "scale-130"
            }
          `}
        >

          {/* Soft light effect behind product */}

          <div
            aria-hidden="true"
            className={`
              pointer-events-none absolute
              inset-[-12%] -z-10 rounded-full

              ${
                dark
                  ? "bg-[radial-gradient(ellipse,rgba(148,215,255,0.18),transparent_68%)]"
                  : "bg-[radial-gradient(ellipse,rgba(255,255,255,0.95),transparent_68%)]"
              }
            `}
          />

          <Image
            src={image}
            alt={imageAlt}
            unoptimized
            fill
            sizes="(max-width: 639px) 96px, (max-width: 1023px) 195px, 190px"
            className="object-cover drop-shadow-[0_10px_10px_rgba(0,0,0,0.17)]"
          />

        </div>

      </div>

      {/* ================= PRODUCT SPECIFICATIONS ================= */}

      <dl className="flex-1">

        {features.map(({ label, value }) => (

          <div
            key={label}
            className={`
              grid
              grid-cols-[minmax(64px,0.32fr)_minmax(0,1fr)]
              items-start gap-3
              border-t py-3.5

              sm:gap-4 sm:py-4

              ${
                dark
                  ? "border-white/25"
                  : "border-[#0D293D]/20"
              }
            `}
          >

            <dt
              className={`
                text-[13px] leading-relaxed
                sm:text-[14px]

                ${
                  dark
                    ? "text-[#C3D9E8]"
                    : "text-[#496576]"
                }
              `}
            >
              {label}
            </dt>

            <dd className="text-[14px] font-semibold leading-relaxed sm:text-[15px]">
              {value}
            </dd>

          </div>

        ))}

      </dl>

      {/* ================= ENQUIRY BUTTON ================= */}

      <Link
        href={{
          pathname: quoteHref,
          query: {
            product: grade.product,
          },
        }}

        className={`
          group mt-auto inline-flex min-h-12
          w-fit max-w-full items-center justify-center
          gap-3 rounded-full border
          px-5 py-3 sm:px-6

          text-[14px] font-semibold
          transition-colors duration-300

          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-4

          ${
            dark
              ? `
                border-gold
                bg-gold
                text-[#fff]

                hover:border-[#65C4FF]
                hover:bg-[#65C4FF]
                focus-visible:outline-white
              `
              : `
                border-[#0D293D]
                text-[#0D293D]

                hover:bg-[#123F6E]
                hover:text-white
                focus-visible:outline-[#0D293D]
              `
          }
        `}
      >

        Add {name.toLowerCase()} to enquiry

        <ArrowRight
          size={18}
          aria-hidden="true"
          className="shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
        />

      </Link>

    </article>
  );
}

// ================= MAIN COMPARISON SECTION =================

export default function TitaniumComparisonWithImages({
  quoteHref = "/contact",
}) {
  const headingId = useId();

  const [hoveredGrade, setHoveredGrade] = useState(null);
  const [focusedGrade, setFocusedGrade] = useState(null);

  // Only one card expands at a time.

  const activeGrade = hoveredGrade ?? focusedGrade;

  return (
    <section
      aria-labelledby={headingId}
      className="bg-white px-4 py-10 sm:px-8 sm:py-14 lg:px-10"
    >

      <div className="mx-auto max-w-[1440px]">

        {/* ================= SECTION HEADING ================= */}

        <h2
          id={headingId}
          className="mx-auto mb-7 max-w-[1100px] text-center text-[clamp(30px,3.6vw,54px)] font-bold leading-[1.15] tracking-[-0.04em] text-[#0D293D] sm:mb-10"
        >

          Same formula.{" "}

          <span className="text-gold">
            Two different whites.
          </span>

        </h2>

        {/* ================= EXPANDING CARDS ================= */}

        <div
          className="flex flex-col items-stretch gap-3 lg:flex-row"

          onPointerLeave={() => setHoveredGrade(null)}

          onPointerCancel={() => setHoveredGrade(null)}

          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget
              )
            ) {
              setFocusedGrade(null);
            }
          }}
        >

          {GRADES.map((grade) => (

            <GradePanel
              key={grade.id}
              grade={grade}
              active={activeGrade === grade.id}
              onHover={setHoveredGrade}
              onFocus={setFocusedGrade}
              quoteHref={quoteHref}
            />

          ))}

        </div>

      </div>

    </section>
  );
}