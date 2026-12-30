"use client";

import { useId, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Award,
  Building2,
  Globe,
  Handshake,
  Layers,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const STATS = [
  { icon: Building2, value: "8", label: ["Years of", "Experience"] },
  { icon: Warehouse, value: "2", label: ["Company", "Warehouses"] },
  { icon: Handshake, value: "400", label: ["Active", "Customers"] },
  { icon: Globe, label: ["Global", "Sourcing", "Network"] },
];

const REASONS = [
  {
    icon: Award,
    title: ["Quality", "Assurance"],
    text: ["Tested and compliant", "materials."],
  },
  {
    icon: Layers,
    title: ["Wide", "Product Range"],
    text: ["A complete portfolio for", "diverse industries."],
  },
  {
    icon: Truck,
    title: ["Reliable", "Supply"],
    text: ["On-time and consistent", "deliveries."],
  },
  {
    icon: Users,
    title: ["Customer", "Centric Approach"],
    text: ["Personalized support", "and long-term partnerships."],
  },
];

export default function AboutUs2({
  productsHref = "/products",
  contactHref = "/contact",
  heroImage = "/about-materials_.webp",
  heroAlt = "Industrial pigment powder, laboratory flasks and polymer granules in a warehouse",
}) {
  const sectionRef = useRef(null);
  const headingId = useId();
  const clipId = useId().replace(/:/g, "");

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(".about-reveal", {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
        });
      },
      sectionRef
    );

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`${poppins.className} overflow-hidden bg-gradient-to-b from-white via-[#F4FAFF] to-[#E3F2FD] text-[#0B2A4A]`}
    >
      <div className="mx-auto max-w-[1906px] [container-type:inline-size]">
        <div className="relative flex flex-col xl:block xl:h-[31.2cqw]">
          <div className="relative z-10 px-5 py-10 sm:px-10 xl:absolute xl:left-[4.4cqw] xl:top-[1.9cqw] xl:p-0">
            <div className="about-reveal flex items-center gap-3 xl:gap-[0.85cqw]">
              <span aria-hidden="true" className="h-[5px] w-10 rounded-full bg-[#38B6FF] xl:h-[0.42cqw] xl:w-[2.75cqw]" />
              <span className="text-[13px] font-medium uppercase tracking-[0.02em] sm:text-[15px] xl:text-[1.12cqw]">
                About Our Company
              </span>
            </div>

            <h2
              id={headingId}
              className="about-reveal mt-4 text-[clamp(30px,7vw,54px)] font-bold leading-[1.12] tracking-[-0.025em] xl:mt-[1cqw] xl:text-[3.25cqw] xl:leading-[1.05]"
            >
              Your Trusted Partner in{" "}
              <br className="hidden sm:block" />
              Industrial <em className="text-[#1C9BEF]">Raw Materials.</em>
            </h2>

            <p className="about-reveal mt-4 max-w-[640px] text-[15px] leading-[1.65] text-[#3D5670] sm:text-[17px] xl:mt-[1cqw] xl:w-[36cqw] xl:max-w-none xl:text-[1.16cqw] xl:leading-[1.38]">
              Aanya Enterprises is a supplier of industrial chemicals and raw
              materials, catering to diverse industries including paints,
              coatings, plastics, paper, printing inks, PVC and rubber.
            </p>

            <div className="about-reveal mt-6 flex flex-wrap gap-3 xl:mt-[1.75cqw] xl:gap-[1.7cqw]">
              <Link
                href={productsHref}
                className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#35B4FA] to-[#1686DB] px-7 text-[15px] font-semibold text-white shadow-[0_8px_18px_-8px_rgba(22,134,219,0.7)] transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B2A4A] xl:h-[3.6cqw] xl:w-[15.2cqw] xl:gap-[0.9cqw] xl:px-0 xl:text-[1.15cqw]"
              >
                Explore Products
                <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform motion-safe:group-hover:translate-x-1 xl:h-[1.25cqw] xl:w-[1.25cqw]" />
              </Link>
              <Link
                href={contactHref}
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#0B2A4A] bg-white px-8 text-[15px] font-semibold transition-colors hover:bg-[#E5F4FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686DB] xl:h-[3.5cqw] xl:w-[10.5cqw] xl:px-0 xl:text-[1.15cqw]"
              >
                Contact Us
              </Link>
            </div>

            <ul className="about-reveal m-0 mt-8 grid list-none grid-cols-2 gap-y-5 p-0 sm:flex xl:mt-[2.1cqw]">
              {STATS.map(({ icon: Icon, value, label }) => (
                <li
                  key={label.join(" ")}
                  className="flex items-start gap-2.5 border-[#C9DCEC] pr-4 sm:border-l sm:pl-4 sm:first:border-l-0 sm:first:pl-0 xl:gap-[0.75cqw] xl:pl-[1.4cqw] xl:pr-[1.15cqw]"
                >
                  <Icon aria-hidden="true" strokeWidth={1.5} className="mt-1 h-8 w-8 shrink-0 xl:h-[2.35cqw] xl:w-[2.35cqw]" />
                  <p className="m-0 text-[13px] leading-[1.35] xl:whitespace-nowrap xl:text-[0.95cqw]">
                    {value && (
                      <strong className="block text-[22px] font-bold leading-[1.2] text-[#1C9BEF] xl:text-[1.55cqw]">
                        {value}
                      </strong>
                    )}
                    <span className={value ? "" : "font-semibold"}>
                      {label.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative h-[300px] sm:h-[440px] xl:absolute xl:right-0 xl:top-0 xl:h-full xl:w-[55.2cqw]">
            <svg aria-hidden="true" viewBox="0 0 1052 595" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <defs>
                <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                  <path
                    transform="scale(0.00095057 0.00168067)"
                    d="M240 0C130 90 40 220 25 360C15 460 40 540 85 595H1052V0Z"
                  />
                </clipPath>
              </defs>
              <path d="M136 0C40 120 -5 250 2 380C8 470 35 545 75 595H1052V0Z" fill="#46BDFD" />
            </svg>
            <div className="absolute inset-0 bg-[#0B2F57]" style={{ clipPath: `url(#${clipId})` }}>
              <Image
                src={heroImage}
                alt={heroAlt}
                fill
                unoptimized
                sizes="(max-width: 1279px) 100vw, 56vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[30%] bg-gradient-to-r from-[#0B2F57] to-transparent" />
            </div>
          </div>
        </div>

        <div className="px-4 py-6 sm:px-8 xl:pb-[2.2cqw] xl:pl-[2.6cqw] xl:pr-[2.15cqw] xl:pt-0">
          <div className="about-reveal relative flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_10px_30px_-10px_rgba(11,42,74,0.28)] xl:h-[9.8cqw] xl:flex-row xl:rounded-[2.2cqw]">
            <div className="shrink-0 bg-[#46BDFD] pb-1.5 xl:w-[17.4cqw] xl:rounded-r-[1.4cqw] xl:pb-0 xl:pr-[0.55cqw]">
              <div className="flex h-full flex-col justify-center bg-gradient-to-br from-[#123F6E] to-[#082747] px-6 py-6 text-white xl:rounded-r-[1.2cqw] xl:py-0 xl:pl-[2.9cqw] xl:pr-0">
                <h3 className="m-0 text-[28px] font-bold leading-[1.2] xl:text-[1.95cqw]">
                  Why <br className="hidden xl:block" />
                  Choose Us?
                </h3>
                <span aria-hidden="true" className="mt-3 h-[5px] w-20 rounded-full bg-[#46BDFD] xl:mt-[0.8cqw] xl:h-[0.4cqw] xl:w-[5.5cqw]" />
              </div>
            </div>

            <ul className="m-0 grid flex-1 list-none gap-y-6 p-5 sm:grid-cols-2 xl:flex xl:items-center xl:justify-between xl:p-0 xl:pl-[2.1cqw] xl:pr-[1.2cqw]">
              {REASONS.map(({ icon: Icon, title, text }) => (
                <li
                  key={title.join(" ")}
                  className="flex items-center gap-4 xl:gap-[1cqw] xl:border-l xl:border-[#D3E2EF] xl:pl-[1.6cqw] xl:first:border-l-0 xl:first:pl-0"
                >
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-white to-[#E2F2FE] text-[#1C9BEF] shadow-[0_6px_16px_-6px_rgba(11,42,74,0.3)] xl:h-[5.3cqw] xl:w-[5.3cqw] xl:rounded-[1cqw]">
                    <Icon aria-hidden="true" strokeWidth={1.8} className="h-8 w-8 xl:h-[2.9cqw] xl:w-[2.9cqw]" />
                  </span>
                  <div>
                    <h4 className="m-0 text-[16px] font-bold leading-[1.25] xl:whitespace-nowrap xl:text-[1.15cqw]">
                      {title.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </h4>
                    <p className="m-0 mt-1.5 text-[13px] leading-[1.45] text-[#4A627B] xl:mt-[0.5cqw] xl:whitespace-nowrap xl:text-[0.9cqw]">
                      {text.map((line) => (
                        <span key={line} className="xl:block">{line} </span>
                      ))}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}