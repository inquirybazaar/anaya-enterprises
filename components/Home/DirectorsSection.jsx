"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const DIRECTORS = [
  {
    id: "dinesh-goyal",
    name: "Dinesh Goyal",
    role: "Director",
    image: "/directors/dinesh-goyal_.png",
    focus: "50% 20%",
    cutout: false,
  },
  {
    id: "anshul-goyal",
    name: "Anshul Goyal",
    role: "Director",
    image: "/directors/anshul-goyal_.png",
    focus: "50% 20%",
    cutout: false,
  },
];

// Product image with a transparent background.
const PRODUCT_IMAGE = "/testi2.webp";

function RosetteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="9" r="6.5" />
      <path d="m9.3 9 2 2 3.5-3.8" />
      <path d="M8.5 14.7 7 22l5-2.6 5 2.6-1.5-7.3" />
    </svg>
  );
}

function GrowthIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 21v-4h3v4M10.500 21v-7h3v7M17 21V11h3v10M2 21h20" />
      <path d="m3 12 6-5 3.500 2L20 3M15.500 3H20v4.500" />
    </svg>
  );
}

const FOCUS =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#EAA91F]";

// Desktop sizes are pixels from a 1905 x 825 design: calc(N*var(--u)) scales them with the width.
const FEATURES = [
  { title: "Industry Expertise", lines: ["Deep domain knowledge", "and market insight."], icon: <RosetteIcon />, offset: "" },
  { title: "Strategic Leadership", lines: ["Driving growth with a", "long-term vision."], icon: <Users strokeWidth={1.8} aria-hidden="true" />, offset: "lg:pl-[calc(4*var(--u))]" },
  { title: "Customer Focus", lines: ["Delivering quality, reliability", "and value."], icon: <GrowthIcon />, offset: "lg:pl-[calc(7*var(--u))]" },
];

function Portrait({ director, side }) {
  const imageRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const initials = director.name.split(" ").map((word) => word[0]).join("");

  // Catches a missing photo that failed before React was ready.
  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <article
      data-anim="person"
      className={`relative aspect-square w-full max-w-[380px] rounded-full bg-white shadow-[0_10px_40px_rgba(20,90,160,0.14)] [container-type:inline-size] lg:absolute lg:top-[calc(192*var(--u))] lg:w-[calc(466*var(--u))] lg:max-w-none ${
        side === "left" ? "lg:left-[calc(494*var(--u))]" : "lg:left-[calc(951*var(--u))]"
      }`}
    >
      <div className="absolute inset-[3.3%] rounded-full bg-[radial-gradient(circle_at_50%_30%,#2E86CC,#0A4C8C_55%,#05294F)]" />
      <div
        className={`absolute inset-x-[3.3%] bottom-[3.3%] overflow-hidden ${
          director.cutout ? "-top-[2%] rounded-[0_0_50%_50%/0_0_45%_45%]" : "top-[3.3%] rounded-full"
        }`}
      >
        {failed ? (
          <span className="absolute inset-0 flex items-center justify-center text-[24cqw] font-bold text-white/55" aria-hidden="true">{initials}</span>
        ) : (
          <Image
            ref={imageRef}
            src={director.image}
            alt={`${director.name}, ${director.role}`}
            fill
            unoptimized
            sizes="(max-width: 1023px) 90vw, 440px"
            onError={() => setFailed(true)}
            style={{ objectFit: "cover", objectPosition: director.focus }}
          />
        )}
      </div>
      <div className="absolute inset-0 overflow-hidden rounded-full">
      <div
          className={`absolute bottom-0 flex h-[31%] flex-col items-center rounded-[12cqw_12cqw_0_0/10cqw_10cqw_0_0] bg-white pt-[3cqw] ${
            side === "left" ? "left-[14.5%] right-[12.5%]" : "inset-x-[13.5%]"
          }`}
        >
          <h3 className="whitespace-nowrap text-[7.1cqw] font-extrabold leading-[1.2]">{director.name}</h3>
          <p className="text-[5.1cqw] leading-[1.35] text-[#142F4E]">{director.role}</p>
          <span className="mt-[1.2cqw] h-[1.1cqw] w-[18cqw] rounded-full bg-[#EAA91F]" />
        </div>
      </div>
      <svg
        className={`pointer-events-none absolute inset-0 h-full w-full fill-[#0A5796] ${side === "right" ? "-scale-x-100" : ""}`}
        viewBox="0 0 466 466"
        aria-hidden="true"
      >
        <path d="M148 444 A228 228 0 0 1 66 389 Q96 438 148 444Z" />
      </svg>
    </article>
  );
}

export default function DirectorsSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap
          .timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true } })
          .from("[data-anim=head]", { opacity: 0, y: 16, duration: 0.6, ease: "power3.out" })
          .from("[data-anim=person]", { opacity: 0, y: 30, duration: 0.8, stagger: 0.12, ease: "power3.out" }, 0.15)
          .from("[data-anim=side]", { opacity: 0, duration: 0.7, stagger: 0.08 }, 0.35);
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="directors-heading"
      className="overflow-hidden bg-gradient-to-b from-white to-[#F1F7FD] text-[#08305C]"
    >
      <div className="mx-auto max-w-[1905px] [container-type:inline-size]">
        <div className="relative flex flex-col items-center gap-7 px-4 py-10 lg:block lg:h-[calc(825*var(--u))] lg:p-0 lg:[--u:calc(100cqw/1905)]">
          <svg className="pointer-events-none absolute left-0 top-0 w-[110px] lg:w-[calc(320*var(--u))]" viewBox="0 0 320 230" aria-hidden="true">
            <path fill="#1686C9" d="M0 0H292C215 25 120 90 0 165Z" />
            <path fill="#073B70" d="M0 0H195C150 80 85 165 0 222Z" />
            <path fill="none" stroke="#fff" strokeWidth="7" d="M0 150C105 130 185 40 305 0" />
            <path fill="none" stroke="#E9B949" strokeWidth="2.500" d="M0 146C105 126 185 37 298 0" />
          </svg>

          <header data-anim="head" className="relative text-center lg:absolute lg:inset-x-0 lg:top-[calc(14*var(--u))]">
            <p className="flex items-center justify-center gap-3.5 text-[13px] font-bold uppercase tracking-[0.32em] before:h-[3px] before:w-12 before:bg-[#EAA91F] before:content-[''] after:h-[3px] after:w-12 after:bg-[#EAA91F] after:content-[''] lg:before:h-[calc(4*var(--u))] lg:before:w-[calc(92*var(--u))] lg:after:h-[calc(4*var(--u))] lg:after:w-[calc(92*var(--u))] lg:gap-[calc(24*var(--u))] lg:text-[length:calc(22*var(--u))] lg:leading-[calc(32*var(--u))]">Leadership</p>
            <h2
              id="directors-heading"
              className="text-[length:clamp(32px,8vw,56px)] font-extrabold leading-[1.2] tracking-[-0.02em] lg:whitespace-nowrap lg:text-[length:calc(77.5*var(--u))] lg:leading-[calc(76*var(--u))]"
            >
              Meet Our <span className="text-[#0B5FA8]">Directors</span>
            </h2>
            <p className="mx-auto max-w-[520px] text-base leading-normal text-[#142F4E] lg:max-w-none lg:text-[length:calc(21*var(--u))] lg:leading-[calc(30*var(--u))]">
              Experienced leadership driving our commitment to quality, reliability and long-term partnerships.
            </p>
          </header>

          <div
            data-anim="side"
            className="w-full max-w-[420px] rounded-[56px_24px_24px_24px] border-[1.5px] border-[#B5D9F4] bg-gradient-to-br from-white to-[#EDF6FE] p-7 lg:absolute lg:left-[calc(53*var(--u))] lg:top-[calc(229*var(--u))] lg:h-[calc(337*var(--u))] lg:w-[calc(428*var(--u))] lg:max-w-none lg:rounded-[calc(76*var(--u))_calc(30*var(--u))_calc(30*var(--u))] lg:px-[calc(32*var(--u))] lg:py-[calc(28*var(--u))]"
          >
            <Building2 className="h-16 w-16 text-[#1479C9] lg:h-[calc(84*var(--u))] lg:w-[calc(84*var(--u))]" strokeWidth={1.6} aria-hidden="true" />
            <h3 className="mt-2 text-3xl font-extrabold lg:mt-[calc(12*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(37*var(--u))] lg:leading-[calc(46*var(--u))]">
              <span className="text-[#0B6BBA]">Aanya</span> Enterprises
            </h3>
            <span className="mb-4 mt-2.5 block h-1 w-[72px] rounded-full bg-[#EAA91F] lg:mb-[calc(18*var(--u))] lg:mt-[calc(8*var(--u))] lg:h-[calc(5*var(--u))] lg:w-[calc(84*var(--u))]" />
            <p className="text-[17px] leading-normal text-[#142F4E] lg:text-[length:calc(22*var(--u))] lg:leading-[calc(32*var(--u))]">Supplies high-quality raw materials and chemical solutions for a wide range of industries.</p>
          </div>

          <div className="relative flex w-full flex-wrap justify-center gap-6 lg:static lg:block">
            <Portrait director={DIRECTORS[0]} side="left" />
            <Portrait director={DIRECTORS[1]} side="right" />
            <span
              className="absolute z-10 hidden items-center justify-center rounded-full bg-white [box-shadow:0_0_0_calc(12*var(--u))_rgba(255,255,255,0.55),0_calc(6*var(--u))_calc(24*var(--u))_rgba(5,40,80,0.25)] lg:left-[calc(895*var(--u))] lg:top-[calc(349*var(--u))] lg:flex lg:h-[calc(121*var(--u))] lg:w-[calc(121*var(--u))]"
              aria-hidden="true"
            >
              <Users className="lg:h-[calc(66*var(--u))] lg:w-[calc(66*var(--u))]" strokeWidth={1.7} />
            </span>
          </div>

          <ul className="w-full max-w-[420px] lg:absolute lg:left-[calc(1455*var(--u))] lg:top-[calc(191*var(--u))] lg:w-[calc(390*var(--u))] lg:max-w-none">
            {FEATURES.map((feature) => (
              <li
                key={feature.title}
                data-anim="side"
                className={`flex gap-5 border-b border-[#D5E3F0] py-4 lg:h-[calc(133*var(--u))] lg:items-start lg:gap-[calc(22*var(--u))] lg:py-4 ${feature.offset}`}
              >
                <span className="flex h-[68px] w-[68px] flex-none items-center justify-center rounded-2xl bg-[#E3F1FC] text-[#0F6CBD] lg:h-[calc(90*var(--u))] lg:w-[calc(92*var(--u))] lg:rounded-[calc(20*var(--u))] [&>svg]:h-[62%] [&>svg]:w-[62%]">{feature.icon}</span>
                <div>
                  <h3 className="text-lg font-extrabold lg:mt-[calc(3*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(23*var(--u))] lg:leading-[calc(30*var(--u))]">{feature.title}</h3>
                  <p className="mt-1 text-[15px] leading-[1.4] text-[#142F4E] lg:mt-[calc(3*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(19.5*var(--u))] lg:leading-[calc(26*var(--u))]">
                    {feature.lines[0]} <br />
                    {feature.lines[1]}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div
            data-anim="side"
            className="relative flex w-full flex-col items-center gap-[18px] rounded-[32px] bg-[linear-gradient(100deg,#063561,#0A4C86_50%,#052C52)] px-5 py-7 text-center text-white lg:absolute lg:left-[calc(87*var(--u))] lg:top-[calc(670*var(--u))] lg:block lg:h-[calc(149*var(--u))] lg:w-[calc(1735*var(--u))] lg:rounded-[calc(44*var(--u))] lg:p-0 lg:text-left"
          >
            <Link
              href="/industries"
              className={`lg:absolute lg:left-[calc(116*var(--u))] lg:top-[calc(27*var(--u))] lg:whitespace-nowrap lg:pl-[calc(36*var(--u))] lg:before:absolute lg:before:left-0 lg:before:top-0 lg:before:h-[calc(96*var(--u))] lg:before:w-[calc(7*var(--u))] lg:before:rounded-full lg:before:bg-[#EAA91F] lg:before:content-[''] ${FOCUS}`}
            >
              <h3 className="text-2xl font-extrabold lg:text-[length:calc(33*var(--u))] lg:leading-[calc(36*var(--u))]">Who We Supply</h3>
              <p className="mt-1.5 text-[15px] leading-normal lg:text-[length:calc(22*var(--u))] lg:leading-[calc(30*var(--u))]">
                Paints, inks, plastics, paper and <br />
                other industrial sectors.
              </p>
            </Link>
            <Link
              href="/products"
              className={`text-[22px] font-extrabold lg:absolute lg:left-[calc(604*var(--u))] lg:top-[calc(34*var(--u))] lg:flex lg:h-[calc(82*var(--u))] lg:items-center lg:whitespace-nowrap lg:border-l lg:border-white/60 lg:pl-[calc(86*var(--u))] lg:text-[length:calc(31*var(--u))] ${FOCUS}`}
            >
              Our Products
            </Link>
            <Link
              href="/products/titanium-dioxide"
              className={`relative block h-40 w-60 lg:absolute lg:bottom-0 lg:left-[calc(930*var(--u))] lg:h-[calc(185*var(--u))] lg:w-[calc(290*var(--u))] ${FOCUS}`}
              aria-label="Titanium Dioxide"
            >
              <Image src={PRODUCT_IMAGE} alt="" fill unoptimized sizes="300px" style={{ objectFit: "contain", objectPosition: "center bottom" }} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}