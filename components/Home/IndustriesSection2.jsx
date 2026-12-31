"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Inria_Serif } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const serif = Inria_Serif({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const INDUSTRIES = [
  {
    id: 1,
    title: "Paint",
    description: "Coatings, décor and industrial paints",
    image: "/industries/paint.webp",
    href: "/industries/paint",
  },
  {
    id: 2,
    title: "Ink",
    description: "Printing, packaging and industrial inks",
    image: "/industries/ink.webp",
    href: "/industries/ink",
  },
  {
    id: 3,
    title: "Powder Washing",
    description: "Detergents, cleaners and washing powders",
    image: "/industries/powder-washing.webp",
    href: "/industries/powder-washing",
  },
  {
    id: 4,
    title: "Paper",
    description: "Printing, writing and packaging paper",
    image: "/industries/paper.webp",
    href: "/industries/paper",
  },
  {
    id: 5,
    title: "PVC Roster Batch",
    description: "Masterbatch solutions for PVC applications",
    image: "/industries/pvc.webp",
    href: "/industries/pvc-roster-batch",
  },
  {
    id: 6,
    title: "UPVC Door & Window",
    description: "Profiles, frames and building applications",
    image: "/industries/upvc.webp",
    href: "/industries/upvc-door-window",
  },
  {
    id: 7,
    title: "Quartz",
    description: "Engineered quartz and surface solutions",
    image: "/industries/quartz.webp",
    href: "/industries/quartz",
  },
  {
    id: 8,
    title: "Leather",
    description: "Finishing, coating and leather processing",
    image: "/industries/leather.webp",
    href: "/industries/leather",
  },
];

const COUNT = INDUSTRIES.length;

// Height of the opening at its centre, relative to its outer edges.
// Lower = deeper curve. 1 = flat.
const CURVE = 0.73;
const SLIDE_SECONDS = 1.6;

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const wrapIndex = (index) => ((index % COUNT) + COUNT) % COUNT;

// Shortest signed distance around a loop of the given size.
const loop = (value, size) => {
  const v = ((value % size) + size) % size;
  return v >= size / 2 ? v - size : v;
};

// Quick to respond, long to settle.
const glide = (p) => 1 - Math.pow(1 - Math.pow(p, 1.2), 3);

/* ---------- Pure geometry: everything is derived from `pos` ---------- */

// The images stay flat. The curve is a fixed window they travel behind.
// `open` runs 0 -> 1, parting the window from its outer edges inwards.
function windowShape(open) {
  const steps = 40;
  const top = [];
  const bottom = [];
  for (let i = 0; i <= steps; i += 1) {
    const u = (i / steps) * 2 - 1;
    const full = 50 * (CURVE + (1 - CURVE) * u * u);
    const half = Math.max(0, full - 50 * (1 - open));
    const x = ((i / steps) * 100).toFixed(2);
    top.push(`${x}% ${(50 - half).toFixed(3)}%`);
    bottom.unshift(`${x}% ${(50 + half).toFixed(3)}%`);
  }
  return `polygon(${top.concat(bottom).join(",")})`;
}

function cardStyle(d) {
  return {
    transform: `translate3d(calc(-50% + ${d.toFixed(4)} * (100% + var(--gap))),0,0)`,
    visibility: Math.abs(d) < 2.5 ? "visible" : "hidden",
  };
}

// The outgoing title is wiped from the left, the incoming one is
// uncovered towards the right, both drifting with the images.
function titleStyle(d) {
  const hidden = clamp01(Math.abs(d) * 2) * 100;
  const left = d < 0 ? hidden : 0;
  const right = d > 0 ? hidden : 0;
  return {
    transform: `translate3d(calc(-54.5% + ${(d * 90).toFixed(2)}%),-50%,0)`,
    clipPath: `inset(-2% ${right.toFixed(2)}% -2% ${left.toFixed(2)}%)`,
    visibility: hidden < 100 ? "visible" : "hidden",
  };
}

// Sized so long names fill the stage and short names still have presence.
const titleSize = (title) =>
  `min(${(96 / (title.length * 0.63)).toFixed(2)}cqh, 24cqh)`;

const ROUND_BUTTON =
  "inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#171717] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#63C3FF]";

export default function IndustriesSection2() {
  const router = useRouter();
  const headingId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = INDUSTRIES[activeIndex];

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const windowRef = useRef(null);
  const tickerRef = useRef(null);
  const detailsRef = useRef(null);
  const cardRefs = useRef([]);
  const titleRefs = useRef([]);
  const labelRefs = useRef([]);

  // `pos` and `target` are unbounded, so the gallery loops in both directions.
  const motion = useRef({ pos: 0, target: 0, open: 1 });
  const labels = useRef({ centres: [], total: 0 });
  const drag = useRef(null);
  const dragged = useRef(false);
  const firstDetails = useRef(true);

  function render() {
    const { pos, open } = motion.current;

    if (windowRef.current) windowRef.current.style.clipPath = windowShape(open);

    const { centres, total } = labels.current;
    let tickerCentre = 0;
    if (total) {
      const base = Math.floor(pos);
      const at = (k) => centres[wrapIndex(k)] + total * Math.floor(k / COUNT);
      tickerCentre = at(base) + (at(base + 1) - at(base)) * (pos - base);
    }

    for (let i = 0; i < COUNT; i += 1) {
      const d = loop(i - pos, COUNT);
      if (cardRefs.current[i]) Object.assign(cardRefs.current[i].style, cardStyle(d));
      if (titleRefs.current[i]) Object.assign(titleRefs.current[i].style, titleStyle(d));

      const label = labelRefs.current[i];
      if (label && total) {
        const x = loop(centres[i] - tickerCentre, total);
        label.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px),-50%,0)`;
        label.style.opacity = String(1 - 0.45 * clamp01(Math.abs(d)));
        label.style.visibility = Math.abs(d) < 2.5 ? "visible" : "hidden";
      }
    }
  }

  function moveTo(target) {
    const m = motion.current;
    m.target = target;
    setActiveIndex(wrapIndex(target));

    gsap.killTweensOf(m, "pos");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      m.pos = target;
      render();
      return;
    }
    gsap.to(m, {
      pos: target,
      duration: SLIDE_SECONDS,
      ease: glide,
      onUpdate: render,
    });
  }

  const step = (direction) => moveTo(motion.current.target + direction);
  const goTo = (index) => {
    const { target } = motion.current;
    moveTo(target + loop(index - target, COUNT));
  };

  // Measure the label ticker. Runs again when fonts load or the size changes.
  useLayoutEffect(() => {
    const measure = () => {
      let cursor = 0;
      const centres = labelRefs.current.map((label) => {
        const width = label ? label.offsetWidth : 0;
        const centre = cursor + width / 2;
        cursor += width;
        return centre;
      });
      labels.current = { centres, total: cursor };
      render();
    };

    measure();
    const observer = new ResizeObserver(measure);
    labelRefs.current.forEach((label) => label && observer.observe(label));
    return () => observer.disconnect();
  }, []);

  // Entrance: the curved window parts from a slit as the section arrives.
  useLayoutEffect(() => {
    const m = motion.current;
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        m.open = 0;
        render();

        gsap
          .timeline({
            scrollTrigger: { trigger: stageRef.current, start: "top 72%", once: true },
          })
          .to(m, { open: 1, duration: 1.5, ease: "power3.out", onUpdate: render }, 0)
          .from(".industry-fade", { autoAlpha: 0, duration: 0.9, ease: "power1.out" }, 0);

        return () => {
          m.open = 1;
          render();
        };
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const m = motion.current;
    return () => gsap.killTweensOf(m);
  }, []);

  // The description follows the title in once the wipe is under way.
  useLayoutEffect(() => {
    if (firstDetails.current) {
      firstDetails.current = false;
      return undefined;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const tween = gsap.fromTo(
      detailsRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.7, delay: 0.25, ease: "power1.out" }
    );
    return () => tween.kill();
  }, [activeIndex]);

  /* ---------- Input ---------- */

  function handleKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const keys = {
      ArrowLeft: () => step(-1),
      ArrowRight: () => step(1),
      Home: () => goTo(0),
      End: () => goTo(COUNT - 1),
    };
    if (!keys[event.key]) return;
    event.preventDefault();
    keys[event.key]();

    // Keep focus on the selected label when navigating inside the ticker.
    if (tickerRef.current?.contains(document.activeElement)) {
      labelRefs.current[wrapIndex(motion.current.target)]?.focus({ preventScroll: true });
    }
  }

  function handlePointerDown(event) {
    dragged.current = false;
    if (!event.isPrimary || event.button !== 0) return;
    const card = cardRefs.current[0];
    const gap = parseFloat(getComputedStyle(card).marginRight) || 0;
    drag.current = {
      id: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
      startPos: 0,
      stride: card.offsetWidth + gap,
      moving: false,
    };
  }

  function handlePointerMove(event) {
    const g = drag.current;
    if (!g || g.id !== event.pointerId) return;
    const m = motion.current;

    if (!g.moving) {
      if (Math.abs(event.clientX - g.startX) < 6) return;
      g.moving = true;
      g.startX = event.clientX;
      g.startPos = m.pos;
      dragged.current = true;
      gsap.killTweensOf(m, "pos");
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    const elapsed = Math.max(1, event.timeStamp - g.lastTime);
    g.velocity = 0.7 * ((event.clientX - g.lastX) / elapsed) + 0.3 * g.velocity;
    g.lastX = event.clientX;
    g.lastTime = event.timeStamp;

    m.pos = g.startPos - (event.clientX - g.startX) / g.stride;
    render();
  }

  function handlePointerEnd(event) {
    const g = drag.current;
    if (!g || g.id !== event.pointerId) return;
    drag.current = null;
    if (!g.moving) return;

    // Carry a flick forward, then settle on the nearest industry.
    const velocity = event.timeStamp - g.lastTime < 90 ? g.velocity : 0;
    const { pos } = motion.current;
    const projected = pos - (velocity * 260) / g.stride;
    const nearest = Math.round(projected);
    moveTo(Math.min(Math.floor(pos) + 1, Math.max(Math.ceil(pos) - 1, nearest)));
  }

  function handleStageClick(event) {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    const card = event.target.closest("[data-index]");
    if (!card) return;
    const index = Number(card.dataset.index);
    if (index === activeIndex) router.push(INDUSTRIES[index].href);
    else goTo(index);
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="overflow-hidden bg-[#171717] text-white"
    >
      <div
        role="group"
        aria-roledescription="carousel"
        aria-labelledby={headingId}
        onKeyDown={handleKeyDown}
        className="flex min-h-[640px] flex-col py-8 sm:py-10 lg:min-h-[max(660px,100svh)] lg:py-12"
      >
        <header className="industry-fade flex flex-col gap-3 px-5 sm:flex-row sm:items-start sm:justify-between sm:gap-10 sm:px-8 lg:px-12">
          <h2
            id={headingId}
className="mt-3 text-[34px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[46px] xl:mt-[0.6cqw] xl:text-[3cqw]"
          >
            Industries We Serve
          </h2>
          <p className="max-w-[40ch] text-[15px] leading-[1.6] text-white">
            Supplying high-quality raw materials and chemical solutions for a wide
            range of industries.
          </p>
        </header>

        {/* Stage */}
        <div
          ref={stageRef}
          onClick={handleStageClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onDragStart={(event) => event.preventDefault()}
          className="relative my-6 h-[430px] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[500px] lg:h-auto lg:min-h-[400px] lg:flex-1"
        >
          {/* Curved window */}
          <div
            ref={windowRef}
            className="absolute -inset-x-[20%] top-1/2 h-[78%] -translate-y-1/2 [--gap:12px] sm:inset-x-0 sm:[--gap:20px] lg:[--gap:2.4vw]"
            style={{ clipPath: windowShape(1) }}
          >
            {INDUSTRIES.map((industry, index) => {
              const offset = loop(index, COUNT);
              const near = Math.abs(loop(index - activeIndex, COUNT)) <= 2;
              return (
                <div
                  key={industry.id}
                  ref={(element) => { cardRefs.current[index] = element; }}
                  data-index={index}
                  className="absolute inset-y-0 left-1/2 mr-[var(--gap)] w-[53%] cursor-pointer overflow-hidden bg-[#232323] will-change-transform sm:w-[50%] lg:w-[32%]"
                  style={cardStyle(offset)}
                >
                  <Image
                    src={industry.image}
                    alt=""
                    fill
                    unoptimized
                    draggable={false}
                    loading={near ? "eager" : "lazy"}
                    sizes="(max-width: 639px) 74vw, (max-width: 1023px) 50vw, 32vw"
                    className="pointer-events-none object-cover object-center"
                  />
                </div>
              );
            })}

            {/* Keeps the white title readable over pale images */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-[56%] -translate-x-1/2 sm:w-[50%] lg:w-[34%]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(12,12,12,0), rgba(12,12,12,0.06) 14%, rgba(12,12,12,0.24) 28%, rgba(12,12,12,0.42) 40%, rgba(12,12,12,0.46) 50%, rgba(12,12,12,0.42) 60%, rgba(12,12,12,0.24) 72%, rgba(12,12,12,0.06) 86%, rgba(12,12,12,0))",
              }}
            />
          </div>

          {/* Vertical titles, sized against the stage height (cqh) */}
          <div
            aria-hidden="true"
            className="industry-fade pointer-events-none absolute inset-0"
            style={{ containerType: "size" }}
          >
            {INDUSTRIES.map((industry, index) => (
              <div
                key={industry.id}
                ref={(element) => { titleRefs.current[index] = element; }}
                className={`${serif.className} absolute left-1/2 top-1/2 uppercase`}
                style={{
                  fontSize: titleSize(industry.title),
                  lineHeight: 0.76,
                  ...titleStyle(loop(index, COUNT)),
                }}
              >
                <span
                  className="block whitespace-nowrap"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  {industry.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Ticker, description and actions */}
        <div className="industry-fade grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-5 px-5 sm:px-8 lg:grid-cols-[1fr_minmax(0,620px)_1fr] lg:items-end lg:px-12">
          <div className="col-span-2 min-w-0 lg:col-span-1 lg:col-start-2 lg:row-start-1">
            <div
              ref={tickerRef}
              role="group"
              aria-label="Select industry"
              className={`${serif.className} relative h-11 overflow-hidden`}
              style={{
                maskImage: "linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent)",
              }}
            >
              {INDUSTRIES.map((industry, index) => (
                <button
                  key={industry.id}
                  ref={(element) => { labelRefs.current[index] = element; }}
                  type="button"
                  tabIndex={index === activeIndex ? 0 : -1}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className="absolute left-1/2 top-1/2 flex h-11 cursor-pointer items-center whitespace-nowrap px-3 text-[14px] font-bold uppercase focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#63C3FF] sm:px-4 sm:text-[15px]"
                  style={{
                    transform: "translate3d(-50%,-50%,0)",
                    visibility: index === 0 ? "visible" : "hidden",
                  }}
                >
                  {industry.title}
                </button>
              ))}
            </div>

            <div ref={detailsRef} aria-live="polite" aria-atomic="true" className="text-center">
              <h3 className="sr-only">{active.title}</h3>
              <p className="text-[15px] leading-[1.6] text-white/70">{active.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:col-start-1 lg:row-start-1">
            <button type="button" onClick={() => step(-1)} aria-label="Previous industry" className={ROUND_BUTTON}>
              <ArrowLeft size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next industry" className={ROUND_BUTTON}>
              <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <Link
            href={active.href}
            aria-label={`Explore the ${active.title} industry`}
            className="inline-flex h-12 items-center justify-center gap-2.5 justify-self-end whitespace-nowrap rounded-full bg-gold px-6 text-[15px] font-semibold text-[#fff] transition-colors duration-300 hover:bg-[#0096FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#63C3FF] lg:col-start-3 lg:row-start-1"
          >
            Know About Us
            <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}