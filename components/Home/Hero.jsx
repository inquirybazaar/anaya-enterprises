"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight, Pause, Play } from "lucide-react";

const STATS = [
  { value: 8, label: "Years of Experience" },
  { value: 2, label: "Warehouses" },
  { value: 100, label: "Employees" },
  { value: 400, label: "Active Customers" },
];

export default function Hero({
  videoSrc = "/herovid.mp4",
  mobileVideoSrc,
  poster,
  reserveNavbarSpace = false,
}) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  // GSAP entrance: no pinning, no changes to the video frame or playback.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-eyebrow", { y: 15, autoAlpha: 0, duration: 0.5 })
          .from(".hero-title-line", {
            yPercent: 110, duration: 1, stagger: 0.13, ease: "power4.out",
          }, "-=0.2")
          .from(".hero-copy", { y: 25, autoAlpha: 0, duration: 0.75 }, "-=0.65")
          .from(".hero-cta", { y: 18, autoAlpha: 0, duration: 0.6 }, "-=0.4")
          .from(".hero-stat", {
            y: 20, autoAlpha: 0, duration: 0.65, stagger: 0.1,
          }, "-=0.35");

        sectionRef.current.querySelectorAll("[data-counter]").forEach((el, i) => {
          const target = Number(el.dataset.counter);
          const count = { value: 0 };
          el.textContent = "0";
          tl.to(count, {
            value: target,
            duration: 1.7,
            ease: "power2.out",
            onUpdate: () => { el.textContent = Math.round(count.value); },
          }, 1.05 + i * 0.1);
        });
      }, sectionRef);
      return () => {
        ctx.revert();
        sectionRef.current?.querySelectorAll("[data-counter]").forEach((el) => {
          el.textContent = el.dataset.counter;
        });
      };
    });
    return () => {
      mm.revert();
      sectionRef.current?.querySelectorAll("[data-counter]").forEach((el) => {
        el.textContent = el.dataset.counter;
      });
    };
  }, []);

  // Keep autoplay muted; respect reduced-motion preferences.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (mq.matches) video.pause();
      else video.play().catch(() => {});
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [videoSrc, mobileVideoSrc]);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <section className="bg-[#F7F4EF] p-2 sm:p-0">
      <div
        ref={sectionRef}
        className="relative isolate flex min-h-[720px] flex-col overflow-hidden rounded-[20px] bg-[#302820] text-white sm:min-h-[730px] sm:rounded-[0px] "
      >
        {/* Full-bleed background video */}
        <video
          ref={videoRef}
          key={videoSrc + (mobileVideoSrc || "")}
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-hidden="true"
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          className="pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover object-center"
        >
          {mobileVideoSrc && (
            <source src={mobileVideoSrc} media="(max-width: 639px)" />
          )}
          <source src={videoSrc} />
        </video>

        {/* Warm cinematic overlays: keep the video visible */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-[#302820]/15" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#211B16]/20 via-[#302820]/10 to-[#302820]/10" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#211B16]/5 via-[#302820]/10 to-[#211B16]/15" />

        <div className={`relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-5 pb-6 sm:px-8 sm:pb-8 lg:px-[5%] ${
            reserveNavbarSpace ? "pt-[88px] lg:pt-[96px]" : "pt-1"
          }`}>

          {/* Split headline and description */}
          {/* Split headline and description */}
<div className="relative grid flex-1 content-center gap-7 pb-12 pt-16 sm:pb-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:content-stretch lg:gap-[12%] lg:pb-8 lg:pt-24">

  {/* LEFT SIDE — Vertically Centered */}
  <div className="md:self-start mt-30">

    <div className="hero-eyebrow mb-6 flex items-center gap-3 text-xs font-medium tracking-wide text-[#F7F4EF] sm:text-sm">
      <span
        aria-hidden="true"
        className="h-[2px] w-9 bg-[#B89B65]"
      />

      Aanya Enterprises · Industrial Chemical Supplier
    </div>

    <h1 className="max-w-[780px] text-[clamp(38px,5vw,44px)] font-bold leading-[1.08] tracking-[-0.05em] [text-shadow:0_2px_24px_rgba(0,0,0,0.16)]">

      {[
        "Premium Chemicals.",
        "Reliable Supply.",
        "Lasting Partnerships.",
      ].map((line, index) => (
        <span key={line} className="block overflow-hidden pb-1">
          <span
            className={`hero-title-line block ${
              index === 1 ? "text-[#E0C791]" : "text-white"
            }`}
          >
            {line}
          </span>
        </span>
      ))}

    </h1>
  </div>

  {/* RIGHT SIDE — Bottom Right */}
  <div className="flex w-full max-w-[410px] flex-col lg:self-end lg:justify-self-end">

    <p className="hero-copy text-[15px] leading-[1.55] text-[#F7F4EF] [text-shadow:0_1px_8px_rgba(0,0,0,0.35)]">
      Your trusted partner for Titanium Dioxide, Lithopone and
      specialty industrial chemicals. Supplying quality materials
      and consistent service to industries across India.
    </p>

    <div className="hero-cta mt-3 flex flex-wrap gap-3">

      <Link
        href="/products"
        className="group inline-flex items-center gap-3 rounded-lg bg-[#B89B65] px-5 py-3.5 text-sm font-bold text-[#302820] transition-colors hover:bg-[#D0B983]"
      >
        Explore Products

        <ArrowUpRight
          size={18}
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </Link>

      <Link
        href="/about"
        className="inline-flex items-center gap-2 rounded-lg border border-white/60 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#302820]"
      >
        About Us
      </Link>

    </div>
  </div>
</div>

          {/* Bottom company statistics, no separate cards */}
          <div className="flex items-end justify-between gap-4 border-t border-white/25 pt-6">
            <div className="grid flex-1 grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-4 lg:max-w-[890px] lg:gap-x-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="hero-stat flex flex-col gap-1 sm:gap-2 lg:flex-row lg:items-center lg:gap-3" aria-label={`${stat.value}+ ${stat.label}`}>
                  <span aria-hidden="true" className="whitespace-nowrap text-[28px] font-bold leading-none tracking-[-0.04em] text-[#E0C791] tabular-nums sm:text-[34px]">
                    <span data-counter={stat.value}>{stat.value}</span>+
                  </span>
                  <span className="max-w-[110px] text-xs leading-snug text-[#F7F4EF] sm:text-sm">{stat.label}</span>
                </div>
              ))}
            </div>
            <button type="button" onClick={toggleVideo} aria-label={playing ? "Pause background video" : "Play background video"} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/50 bg-[#302820]/40 text-white transition-colors hover:bg-[#B89B65] hover:text-[#302820] sm:h-12 sm:w-12">
              {playing ? <Pause size={20} /> : <Play size={20} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
