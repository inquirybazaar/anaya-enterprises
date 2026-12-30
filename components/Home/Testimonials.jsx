"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Pause, Play, Star } from "lucide-react";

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
    image: "/client-2.webp",
    rating: 5,
    review:
      "Top-notch product quality and support. Aanya Enterprises always delivers as promised.",
  },
];

/* ---------- Easy settings ---------- */
const SPEED = 0.13; // cards per second. Higher = faster, negative = other way
const CARD_ANGLE = 12.5; // degrees between cards. Higher = rounder arc
const CARD_GAP = 0.1; // space between cards, as a share of card width
const HOLD_AFTER_ARROW = 2.5; // seconds to rest after an arrow is pressed

/* ---------- Geometry ---------- */
const COUNT = TESTIMONIALS.length;
// The list repeats so the loop has no visible beginning or end.
const SLOTS = COUNT * Math.ceil(10 / COUNT);
const CARDS = Array.from({ length: SLOTS }, (_, slot) => ({
  ...TESTIMONIALS[slot % COUNT],
  slot,
  isCopy: slot >= COUNT,
}));
const RADIANS = Math.PI / 180;
// Wheel radius, measured in card widths.
const RADIUS = (1 + CARD_GAP) / (2 * Math.sin((CARD_ANGLE / 2) * RADIANS));

const clamp = (min, value, max) => Math.min(max, Math.max(min, value));
const loop = (value, length) => {
  const v = ((value % length) + length) % length;
  return v >= length / 2 ? v - length : v;
};

// Where a card sits on the wheel. `offset` 0 is the top centre.
function cardTransform(offset, spread) {
  const angle = offset * CARD_ANGLE * spread;
  const x = Math.sin(angle * RADIANS) * RADIUS;
  const y = (1 - Math.cos(angle * RADIANS)) * RADIUS + (1 - spread) * 0.35;
  return `translate3d(calc(-50% + var(--card) * ${x.toFixed(5)}),calc(var(--card) * ${y.toFixed(5)}),0) rotate(${angle.toFixed(3)}deg)`;
}

export default function Testimonials() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const barRefs = useRef([]);
  const engine = useRef(null);
  const pausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const wheel = { position: 0.5, spread: 1 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isWide = window.matchMedia("(min-width: 768px)");

    let velocity = SPEED;
    let holdFor = 0;
    let isStepping = false;
    let isHovered = false;
    let inView = false;
    let gesture = null;

    // Wide screens rest with two cards either side of centre, phones on one.
    const restPoint = () => (isWide.matches ? 0.5 : 0);
    if (!isWide.matches) wheel.position = 0;

    function render() {
      cardRefs.current.forEach((card, slot) => {
        if (card) {
          card.style.transform = cardTransform(loop(slot - wheel.position, SLOTS), wheel.spread);
        }
      });
      const progress = (((wheel.position - restPoint()) % COUNT) + COUNT) % COUNT;
      barRefs.current.forEach((bar, i) => {
        if (bar) bar.style.transform = `translate3d(${((progress - i * COUNT) * 100).toFixed(2)}%,0,0)`;
      });
    }

    function tick(time, delta) {
      if (!inView || isStepping || gesture?.moving) return;
      const dt = Math.min(delta, 50) / 1000;
      if (holdFor > 0) holdFor -= dt;
      const resting = isHovered || pausedRef.current || reduced.matches || holdFor > 0;
      const goal = resting ? 0 : SPEED;
      velocity += (goal - velocity) * (1 - Math.exp(-dt * (resting ? 5 : 2)));
      if (Math.abs(velocity) < 0.0005) return;
      wheel.position += velocity * dt;
      render();
    }

    function step(direction) {
      const rest = restPoint();
      const from = isStepping ? step.target : wheel.position;
      // Always travel at least half a card, so a press is never a tiny nudge.
      const target = Math.round(from - rest + direction * (isStepping ? 1 : 0.999)) + rest;
      step.target = target;
      velocity = 0;
      holdFor = HOLD_AFTER_ARROW;
      gsap.killTweensOf(wheel, "position");
      if (reduced.matches) {
        wheel.position = target;
        render();
        return;
      }
      isStepping = true;
      gsap.to(wheel, {
        position: target,
        duration: 0.9,
        ease: "power3.out",
        onUpdate: render,
        onComplete: () => { isStepping = false; },
      });
    }

    /* Drag or swipe to turn the wheel, release to throw it */
    function onDown(event) {
      if (!event.isPrimary || event.button !== 0) return;
      const spacing = cardRefs.current[0].offsetWidth * (1 + CARD_GAP);
      gesture = { id: event.pointerId, x: event.clientX, time: event.timeStamp, speed: 0, spacing, moving: false };
    }

    function onMove(event) {
      if (!gesture || gesture.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x;
      if (!gesture.moving) {
        if (Math.abs(dx) < 6) return;
        gesture.moving = true;
        isStepping = false;
        gsap.killTweensOf(wheel, "position");
        stage.setPointerCapture(event.pointerId);
      }
      const change = -dx / gesture.spacing;
      const elapsed = Math.max(1, event.timeStamp - gesture.time) / 1000;
      wheel.position += change;
      gesture.speed = gesture.speed * 0.4 + (change / elapsed) * 0.6;
      gesture.x = event.clientX;
      gesture.time = event.timeStamp;
      render();
    }

    function onUp(event) {
      if (!gesture || gesture.id !== event.pointerId) return;
      if (gesture.moving) {
        const thrown = event.timeStamp - gesture.time < 90 && !reduced.matches;
        velocity = thrown ? clamp(-5, gesture.speed, 5) : 0;
      }
      gesture = null;
    }

    const onEnter = (event) => { if (event.pointerType === "mouse") isHovered = true; };
    const onLeave = () => { isHovered = false; };

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerenter", onEnter);
    stage.addEventListener("pointerleave", onLeave);

    engine.current = { step };
    render();
    gsap.ticker.add(tick);

    // Only turns while the section is on screen.
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; });
    observer.observe(stage);

    // Entrance: the heading rises and the stacked cards fan out.
    const context = gsap.context(() => {
      if (reduced.matches) return;
      wheel.spread = 0.12;
      render();
      gsap
        .timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true } })
        .from(".testimonial-heading-line", {
          yPercent: 110,
          duration: 1,
          stagger: 0.1,
          ease: "power4.out",
        }, 0)
        .from([stage, ".testimonial-fade"], { autoAlpha: 0, duration: 0.6, ease: "power1.out" }, 0.15)
        .to(wheel, { spread: 1, duration: 1.5, ease: "expo.out", onUpdate: render }, 0.2);
    }, sectionRef);

    return () => {
      context.revert();
      observer.disconnect();
      gsap.ticker.remove(tick);
      gsap.killTweensOf(wheel);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("pointerenter", onEnter);
      stage.removeEventListener("pointerleave", onLeave);
      engine.current = null;
    };
  }, []);

  function togglePause() {
    pausedRef.current = !pausedRef.current;
    setIsPaused(pausedRef.current);
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-white py-12 text-ink sm:py-14"
    >
      {/* Heading */}
      <header className="px-4 text-center sm:px-8">
        <p className="testimonial-fade mb-3 text-[14px] text-muted sm:mb-4 sm:text-[16px]">
          Testimonials 
        </p>
        <h2
          id="testimonials-heading"
          className="text-[clamp(34px,9.4vw,60px)] font-medium uppercase leading-[0.96] tracking-[-0.055em] md:text-[clamp(52px,3.6vw,80px)]"
        >
          <span className="block overflow-hidden pb-[0.04em]">
            <span className="testimonial-heading-line block">Trusted by industry</span>
          </span>
          <span className="block overflow-hidden pb-[0.04em]">
            <span className="testimonial-heading-line block">professionals</span>
          </span>
        </h2>
      </header>

      {/* Turning cards. --card is the card width, --tall its height. */}
      <div
        ref={stageRef}
        className="relative mt-8 h-[calc(var(--tall)+17vw)] cursor-grab touch-pan-y select-none [--card:min(78vw,350px)] [--tall:270px] active:cursor-grabbing sm:mt-10 md:h-[calc(var(--tall)+10.5vw)] md:[--card:clamp(350px,32.5vw,600px)] md:[--tall:clamp(240px,21vw,390px)]"
      >
        <ul className="m-0 list-none p-0">
          {CARDS.map((item) => (
            <li
              key={item.slot}
              ref={(element) => { cardRefs.current[item.slot] = element; }}
              aria-hidden={item.isCopy || undefined}
              className="absolute left-1/2 top-3 h-[var(--tall)] w-[var(--card)] will-change-transform"
              style={{ transform: cardTransform(loop(item.slot - 0.5, SLOTS), 1) }}
            >
              <figure className="m-0 flex h-full flex-col rounded-[24px] bg-soft p-6 md:rounded-[clamp(22px,2vw,36px)] md:p-[clamp(20px,2.1vw,40px)]">
                <figcaption className="flex items-center justify-between gap-4">
                  <span className="relative block h-[64px] w-[64px] shrink-0 overflow-hidden rounded-full bg-tint md:h-[clamp(56px,5.4vw,100px)] md:w-[clamp(56px,5.4vw,100px)]">
                    <Image
                      unoptimized
                      src={item.image}
                      alt=""
                      fill
                      sizes="100px"
                      draggable={false}
                      className="object-cover"
                    />
                  </span>
                  <span className="block min-w-0 text-left">
                    <span className="block text-[21px] leading-[1.15] tracking-[-0.03em] md:text-[clamp(20px,2vw,36px)]">
                      {item.name}
                    </span>
                    <span className="mt-1 block text-[14px] leading-[1.3] md:text-[clamp(13px,1.1vw,20px)]">
                      {item.designation}
                    </span>
                  </span>
                </figcaption>

                <blockquote className="m-0 mt-auto text-[16px] italic leading-[1.35] tracking-[-0.01em] md:text-[clamp(15px,1.35vw,25px)]">
                  <span aria-hidden="true" className="mr-[0.1em] text-[1.7em] leading-[0] text-primary align-[-0.28em]">
                    &ldquo;
                  </span>
                  {item.review}
                  <span aria-hidden="true" className="ml-[0.1em] text-[1.7em] leading-[0] text-primary align-[-0.42em]">
                    &rdquo;
                  </span>
                </blockquote>

                <div
                  role="img"
                  aria-label={`Rated ${item.rating} out of 5`}
                  className="mt-auto flex justify-end gap-1 pt-3"
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      strokeWidth={1.3}
                      className={`h-[17px] w-[17px] md:h-[clamp(15px,1.25vw,22px)] md:w-[clamp(15px,1.25vw,22px)] ${i < item.rating ? "fill-gold text-gold" : "fill-transparent text-muted"}`}
                    />
                  ))}
                </div>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      {/* Controls */}
      <div className="testimonial-fade relative mt-6 flex items-center justify-between gap-4 px-4 sm:px-8 lg:px-10">
        <button
          type="button"
          onClick={() => engine.current?.step(-1)}
          aria-label="Previous testimonial"
          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ink/25 text-ink transition-colors duration-300 hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary bg-[#123F6E] text-white"
        >
          <ArrowLeft size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-3 pl-14 motion-reduce:pl-0">
          <div aria-hidden="true" className="relative h-[3px] w-[clamp(90px,19vw,320px)] overflow-hidden rounded-full bg-ink/10">
            {[0, 1].map((i) => (
              <span
                key={i}
                ref={(element) => { barRefs.current[i] = element; }}
                className="absolute inset-y-0 left-0 rounded-full bg-ink"
                style={{ width: `${100 / COUNT}%`, transform: `translate3d(${-i * COUNT * 100}%,0,0)` }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? "Start rotation" : "Pause rotation"}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary motion-reduce:hidden  bg-[#123F6E] text-white"
          >
            {isPaused
              ? <Play size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              : <Pause size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />}
          </button>
        </div>

        <button
          type="button"
          onClick={() => engine.current?.step(1)}
          aria-label="Next testimonial"
          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-white transition-colors duration-300 hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 !bg-[#123F6E] text-white"
        >
          <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}