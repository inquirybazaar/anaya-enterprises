"use client";

import { useId, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  ["Requirement Assessment", "Your application, grade and quantity."],
  ["Grade Selection", "A suitable rutile or anatase grade."],
  ["Product Sourcing", "Material to your agreed specification."],
  ["Quality Verification", "Specifications and documents reviewed."],
  ["Supply & Delivery", "Dispatch arranged to your location."],
];

// Point in the bag's journey (0 to 1) at which each step lights up
const REVEAL_AT = [0, 0.22, 0.44, 0.68, 0.9];

// Extra scroll distance (px) while the section is held on large screens
const PIN_SCROLL = 1600;

// position: sticky stops working if a parent element clips or scrolls its content
function stickyIsBlocked(element) {
  const clips = (node) => {
    const { overflowX, overflowY } = getComputedStyle(node);
    return /hidden|auto|scroll/.test(`${overflowX} ${overflowY}`);
  };
  for (let node = element.parentElement; node && node !== document.body; node = node.parentElement) {
    if (clips(node)) return true;
  }
  return clips(document.body) && clips(document.documentElement);
}

export default function OurProcess({ bagImage = "/categories/titanium.png" }) {
  const wrapperRef = useRef(null);
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const bagRef = useRef(null);
  const truckRef = useRef(null);
  const headingId = useId();

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        all: "all",
        large: "(min-width: 1024px) and (min-height: 640px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { large, reduce } = context.conditions;
        const wrapper = wrapperRef.current;
        const section = sectionRef.current;
        const bag = bagRef.current;
        const truck = truckRef.current;

        // Distance from the bag's start to just beside the truck
        const distance = () =>
          Math.max(0, truck.offsetLeft - bag.offsetLeft - bag.offsetWidth - 8);

        if (reduce) {
          const place = () => gsap.set(bag, { x: distance() });
          place();
          ScrollTrigger.addEventListener("refresh", place);
          return () => ScrollTrigger.removeEventListener("refresh", place);
        }

        // Hold the section only if all of it fits on the screen
        const pinned =
          large && section.offsetHeight <= window.innerHeight && !stickyIsBlocked(wrapper);
        if (pinned) wrapper.dataset.pinned = "true";

 const tl = gsap.timeline({
  scrollTrigger: pinned
    ? {
        trigger: wrapper,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        invalidateOnRefresh: true,
      }
    : {
        trigger: sceneRef.current,
        start: "top 85%",
        toggleActions: "restart none none reset",
        invalidateOnRefresh: true,
      },
});

tl.to(bag, { x: distance, duration: pinned ? 1 : 2.5, ease: "none" }, 0);

gsap.utils.toArray(".process-step").forEach((step, i) => {
  if (pinned) {
    if (i === 0) return;
    tl.fromTo(step, { opacity: 0.35 }, { opacity: 1, duration: 0.08 }, REVEAL_AT[i]);
  } else {
    gsap.fromTo(
      step,
      { opacity: 0.35 },
      {
        opacity: 1,
        duration: 0.5,
        scrollTrigger: {
          trigger: step,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }
});

        // Short hold so the finished state is visible before the section releases
        if (pinned) tl.to({}, { duration: 0.15 });

        return () => delete wrapper.dataset.pinned;
      },
      wrapperRef
    );
// Recalculate trigger points when the page height changes
const refresh = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause();
const observer = new ResizeObserver(() => refresh.restart(true));
observer.observe(document.body);

return () => {
  observer.disconnect();
  refresh.kill();
  mm.revert();
};
    return () => mm.revert();
  }, []);

  return (
    // When pinned, the wrapper is tall and the section sticks inside it
    <div
      ref={wrapperRef}
      style={{ "--pin-scroll": `${PIN_SCROLL}px` }}
      className="group/process relative w-full min-w-0 data-[pinned]:h-[calc(100vh+var(--pin-scroll))]"
    >
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="overflow-hidden bg-[#e3f2fd] pt-12 text-[#0d2941] sm:pt-16 lg:pt-20 group-data-[pinned]/process:sticky group-data-[pinned]/process:top-0 group-data-[pinned]/process:flex group-data-[pinned]/process:h-screen group-data-[pinned]/process:flex-col group-data-[pinned]/process:justify-center"
    >
      <div className="mx-auto w-full max-w-[1540px] px-5 sm:px-8 lg:px-[5%]">
        <h2
          id={headingId}
          className="text-[clamp(32px,4.4vw,68px)] font-bold leading-[1.1] tracking-[-0.035em]"
        >
          From Requirement to Delivery
        </h2>

        <ol className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-8">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="process-step">
              <h3 className="text-[19px] font-bold leading-snug xl:text-[24px]">
                {i + 1}. {title}
              </h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#4a6178] xl:text-[20px]">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Scene: bag travels to the truck */}
      <div ref={sceneRef} aria-hidden="true" className="relative mx-auto mt-6 h-[clamp(120px,13vw,200px)] w-full max-w-[1540px] shrink-0">
        <div ref={bagRef} className="absolute bottom-0 left-[5%] z-10 w-[clamp(56px,11vw,90px)] lg:w-[clamp(86px,8.4vw,128px)]">
          <img src={bagImage} alt="" className="block h-[clamp(80px,17vw,130px)] lg:h-[clamp(112px,11vw,165px)] w-full object-contain object-bottom" />
          {/* Pallet */}
          <svg viewBox="0 0 128 28" className="block w-full">
            <path fill="#dfa95c" d="M0 0h128v8H0zM0 21h128v7H0z" />
            <path fill="#a9773c" d="M5 8h19v13H5zM54 8h19v13H54zM104 8h19v13h-19z" />
          </svg>
        </div>

        <div ref={truckRef} className="absolute -bottom-1 right-[5%] w-[clamp(140px,38vw,250px)] lg:w-[clamp(218px,21.3vw,330px)]">
          <svg viewBox="0 0 330 140" className="block w-full">
            <rect width="224" height="106" rx="5" fill="#0d2941" />
            <path fill="#0277d4" d="M232 32h54l37 37v39h-91z" />
            <path fill="#c5e3fb" d="M245 44h35l24 27h-59z" />
            <path fill="#081c2e" d="M0 105h328v10H0z" />
            {[53, 167, 282].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="119" r="21" fill="#081c2e" />
                <circle cx={cx} cy="119" r="8" fill="#c9d4dc" />
              </g>
            ))}
            <text x="112" y="50" textAnchor="middle" fontSize="28" fontWeight="700" fill="#fff">Aanya</text>
            <text x="112" y="78" textAnchor="middle" fontSize="22" fontWeight="700" fill="#e5ae45">Enterprises</text>
          </svg>
        </div>
      </div>

      {/* Road */}
      <div aria-hidden="true" className="h-[52px] shrink-0 border-y-[22px] border-[#c9d4dc] bg-[#e5ae45] bg-clip-padding" />
    </section>
    </div>
  );
}