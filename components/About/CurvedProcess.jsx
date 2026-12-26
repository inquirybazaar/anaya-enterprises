"use client";

import { Fragment, useId, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ClipboardList, ShieldCheck, Truck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const HEADING = ["From", "requirement", "to", "delivery"];

// `x` is the icon's horizontal position in the SVG viewBox (0–1000).
// It must match the `xl:left-[…]` value in `node`.
const STEPS = [
  {
    number: "1",
    title: "Understand Your Requirements",
    description:
      "Tell us your application, preferred titanium dioxide grade and required quantity. We help you identify the right material.",
    icon: ClipboardList,
    x: 160,
    node: "xl:left-[16%] xl:top-[63.16%]",
    content: "xl:left-[2%] xl:top-[4%]",
  },
  {
    number: "2",
    title: "Source & Verify Quality",
    description:
      "We source the selected materials and review product specifications and quality documentation before dispatch.",
    icon: ShieldCheck,
    x: 500,
    node: "xl:left-1/2 xl:top-[20.53%]",
    content: "xl:left-[35.5%] xl:top-[61%]",
  },
  {
    number: "3",
    title: "Supply & Delivery",
    description:
      "Once your order is confirmed, we coordinate packaging, dispatch and delivery to your required location.",
    icon: Truck,
    x: 860,
    node: "xl:left-[86%] xl:top-[32.89%]",
    content: "xl:left-[70%] xl:top-[61%]",
  },
];

const CURVE =
  "M 12 212 C 68 230 110 240 160 240 C 335 240 365 78 500 78 C 615 78 650 218 745 218 C 810 218 813 125 860 125 C 913 125 951 133 988 146";

// Large numerals: solid at the top, fading out behind the title.
const NUMBER_STYLE = {
  backgroundImage:
    "linear-gradient(180deg, var(--color-primary) 12%, rgba(0,150,255, 0) 86%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
};

// The curve always moves left to right, so a binary search finds
// the exact path length at any x position.
function lengthAtX(path, total, x) {
  let low = 0;
  let high = total;
  for (let i = 0; i < 24; i += 1) {
    const mid = (low + high) / 2;
    if (path.getPointAtLength(mid).x < x) low = mid;
    else high = mid;
  }
  return low;
}

// Plays once, when the line first reaches a step.
function createStepReveal(step) {
  return gsap
    .timeline({ paused: true, defaults: { ease: "power3.out" } })
    .fromTo(
      step.querySelector(".process-icon"),
      { scale: 0.84 },
      { scale: 1, duration: 0.7, ease: "back.out(2.4)" },
      0
    )
    .from(
      step.querySelector(".process-number"),
      { yPercent: 45, opacity: 0, duration: 1 },
      0.1
    )
    .from(
      step.querySelectorAll(".process-item"),
      { y: 20, opacity: 0, duration: 0.65, stagger: 0.1 },
      0.2
    );
}

export default function CurvedProcess({ quoteHref = "/contact" }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const stageRef = useRef(null);
  const pathRef = useRef(null);
  const dotRef = useRef(null);
  const headingId = useId();

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1280px)",
        mobile: "(max-width: 1279px)",
        motionOK: "(prefers-reduced-motion: no-preference)",
      },
      ({ conditions }) => {
        // The markup is already in its finished state, so visitors who
        // prefer reduced motion see the complete section.
        if (!conditions.motionOK) return undefined;

        const root = sectionRef.current;
        const path = pathRef.current;
        const dot = dotRef.current;
        const steps = Array.from(root.querySelectorAll(".process-step"));
        const reveals = steps.map(createStepReveal);

        const setReached = (index, reached) => {
          steps[index].dataset.pending = String(!reached);
          if (reached) reveals[index].play();
        };

        steps.forEach((step) => {
          step.dataset.pending = "true";
        });

        // Header: words rise out of a mask, then the supporting content.
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 82%",
              once: true,
            },
          })
          .from(root.querySelectorAll(".process-word"), {
            yPercent: 115,
            duration: 0.95,
            stagger: 0.08,
          })
          .from(
            root.querySelectorAll(".process-fade"),
            { y: 14, opacity: 0, duration: 0.7, stagger: 0.1 },
            0.25
          );

        if (conditions.desktop) {
          // Desktop: the line draws along the curve as you scroll.
          const total = path.getTotalLength();
          const stops = STEPS.map(({ x }) => lengthAtX(path, total, x) - 30);
          const route = { progress: 0 };

          const render = () => {
            const travelled = total * route.progress;
            const point = path.getPointAtLength(travelled);

            path.style.strokeDashoffset = String(total - travelled);
            dot.setAttribute("transform", `translate(${point.x} ${point.y})`);
            dot.style.opacity = route.progress > 0.985 ? "0" : "1";
            stops.forEach((stop, index) => setReached(index, travelled >= stop));
          };

          path.style.strokeDasharray = String(total);
          render();

          gsap.to(route, {
            progress: 1,
            ease: "none",
            onUpdate: render,
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top 78%",
              end: "bottom 78%",
              scrub: 0.9,
            },
          });
        } else {
          // Tablet and phone: each connector fills down to the next step.
          steps.forEach((step, index) => {
            ScrollTrigger.create({
              trigger: step,
              start: "top 74%",
              onEnter: () => setReached(index, true),
              onLeaveBack: () => setReached(index, false),
            });

            const fill = step.querySelector(".process-connector");
            if (!fill) return;

            gsap.from(fill, {
              scaleY: 0,
              transformOrigin: "center top",
              ease: "none",
              scrollTrigger: {
                trigger: step,
                start: "top 74%",
                endTrigger: steps[index + 1],
                end: "top 74%",
                scrub: 0.4,
              },
            });
          });
        }

        // Restore the finished state when the breakpoint changes.
        return () => {
          steps.forEach((step) => {
            delete step.dataset.pending;
          });
          path.style.strokeDasharray = "";
          path.style.strokeDashoffset = "";
          dot.style.opacity = "";
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="overflow-hidden bg-white py-10 sm:py-16"
    >
      <div className="mx-auto max-w-full rounded-2xl bg-white  py-14 shadow-[0_20px_60px_-30px_rgba(11,42,66,0.25)]  sm:py-12">
        <div ref={headerRef} className="mx-auto max-w-[720px] text-center">
          <p className="process-fade inline-flex rounded-full border-[1.5px] border-primary px-4 py-1.5 text-[13px] font-medium text-primary-dark">
            Our process
          </p>

          <h2
            id={headingId}
            className="mt-5 text-[clamp(32px,3.8vw,50px)] font-medium leading-[1.15] tracking-[-0.025em] text-ink"
          >
            {HEADING.map((word) => (
              <Fragment key={word}>
                <span className="-mb-[0.16em] -mr-[0.04em] inline-block overflow-hidden pb-[0.16em] pr-[0.04em] align-bottom">
                  <span className="process-word inline-block">{word}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h2>

          <p className="process-fade mx-auto mt-4 max-w-[460px] text-[15px] leading-relaxed text-muted sm:text-[17px]">
            Three simple steps to source the right industrial chemicals for your
            business.
          </p>

          <div className="process-fade mt-7">
            <Link
              href={quoteHref}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-9 py-3.5 text-sm font-medium text-white shadow-[0_14px_26px_-10px_rgba(0,150,255,0.65)] transition-colors duration-300 hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Get a Quote
            </Link>
          </div>
        </div>

        {/* Desktop: curved route. Tablet/mobile: vertical timeline. */}
        <div
          ref={stageRef}
          className="relative mx-auto mt-20 max-w-[480px] xl:mb-4 xl:mt-12 xl:aspect-[1000/380] xl:max-w-[1160px]"
        >
          <svg
            viewBox="0 0 1000 380"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible xl:block"
          >
            <path
              d={CURVE}
              stroke="var(--color-soft)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              ref={pathRef}
              d={CURVE}
              stroke="var(--color-primary)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Leading dot, visible only while the line is drawing */}
            <g ref={dotRef} className="opacity-0 transition-opacity duration-300">
              <circle r="13" fill="var(--color-primary)" fillOpacity="0.18" />
              <circle r="6" fill="var(--color-primary)" />
            </g>
          </svg>

          <ol className="relative m-0 list-none space-y-16 p-0 xl:absolute xl:inset-0 xl:space-y-0">
            {STEPS.map(
              (
                { number, title, description, icon: Icon, node, content },
                index
              ) => (
                <li
                  key={number}
                  className="process-step group relative flex items-start gap-5 sm:gap-7 xl:static xl:block"
                >
                  {index < STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-16 left-[27px] top-14 w-[3px] bg-soft xl:hidden"
                    >
                      <div className="process-connector h-full w-full bg-primary" />
                    </div>
                  )}

                  {/* The outer wrapper handles centering, so GSAP can
                      scale the icon without affecting its position. */}
                  <div
                    className={`relative z-10 shrink-0 xl:absolute xl:-translate-x-1/2 xl:-translate-y-1/2 ${node}`}
                  >
                    <div className="process-icon grid h-14 w-14 place-items-center rounded-lg bg-white text-primary-dark shadow-[0_16px_30px_-8px_rgba(0,150,255,0.6),0_2px_8px_rgba(11,42,66,0.06)] transition-colors duration-500 group-data-[pending=true]:text-tint xl:h-[70px] xl:w-[70px]">
                      <Icon
                        size={32}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="transition-transform duration-300 motion-safe:group-hover:scale-110"
                      />
                    </div>
                  </div>

                  <div
                    className={`relative min-w-0 flex-1 xl:absolute xl:w-[29%] xl:pt-11 ${content}`}
                  >
                    <div className="xl:relative xl:w-fit">
                      <span
                        aria-hidden="true"
                        style={NUMBER_STYLE}
                        className="process-number pointer-events-none absolute -top-11 right-0 select-none text-[84px] font-bold leading-none xl:-bottom-4 xl:left-full xl:right-auto xl:top-auto xl:-ml-2 xl:text-[108px]"
                      >
                        {number}
                      </span>
                      <h3 className="process-item relative text-[19px] font-medium leading-snug tracking-[-0.015em] text-ink sm:text-[21px] xl:whitespace-nowrap">
                        {title}
                      </h3>
                    </div>
                    <p className="process-item relative mt-3 max-w-[320px] text-[15px] leading-[1.6] text-muted">
                      {description}
                    </p>
                  </div>
                </li>
              )
            )}
          </ol>
        </div>
      </div>
    </section>
  );
}