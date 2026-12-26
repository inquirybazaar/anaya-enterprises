"use client";

import { useId, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ProductsCTA({
  email = "sales@aanyaenterprise.com",
  href = "/contact",
  buttonText = "Get a Quote",
  backgroundSrc = "/ctaImage.webp",
}) {
  const sectionRef = useRef(null);
  const headingId = useId();

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        });

        tl.from(".cta-email", {
          y: 12,
          autoAlpha: 0,
          duration: 0.5,
        })
          .from(
            ".cta-line",
            {
              yPercent: 110,
              duration: 0.85,
              stagger: 0.13,
              ease: "power4.out",
            },
            "-=0.25"
          )
          .from(
            ".cta-product-image",
            { autoAlpha: 0, duration: 0.9 },
            "-=0.6"
          )
          .from(
            ".cta-button",
            { y: 15, autoAlpha: 0, duration: 0.55 },
            "-=0.5"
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
      className="bg-[#F7F4EF] px-5 py-12 sm:px-8"
    >
      <div className="relative isolate mx-auto flex min-h-[320px] max-w-[1160px] flex-col items-center overflow-hidden rounded-[12px] border border-[#EDE5D8] bg-white px-5 pb-20 pt-10 text-center shadow-[0_22px_45px_-30px_rgba(48,40,32,0.35)] sm:min-h-[400px] sm:px-10 sm:pb-24 sm:pt-12">
        {/* Bottom-aligned absolute image behind the content */}
        <div
          aria-hidden="true"
          className="cta-product-image pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[55%] w-full sm:h-[65%]"
        >
          <Image
            unoptimized
            src={backgroundSrc}
            alt=""
            fill
            sizes="(max-width: 767px) 100vw, 1160px"
            className="object-contain object-bottom lg:object-cover lg:object-center"
          />
          {/* Fade gradually into the white top of the card */}
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/70 to-white/20" />
        </div>

        <a
          href={`mailto:${email}`}
          className="cta-email max-w-full break-all text-sm font-medium text-[#796D60] underline-offset-4 transition-colors hover:text-[#302820] hover:underline"
        >
          {email}
        </a>

        <h2
          id={headingId}
          className="mt-4 max-w-[810px] text-[clamp(30px,4.3vw,58px)] font-bold leading-[0.90] tracking-[-0.045em] text-[#302820]"
        >
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="cta-line block">
              Let’s find the{" "}
              <span className="text-[#9B804D]">right material</span>
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="cta-line block">for your business.</span>
          </span>
        </h2>

        <Link
          href={href}
          className="cta-button group mt-7 inline-flex items-center justify-center gap-3 rounded-full bg-[#302820] px-7 py-3.5 text-sm font-semibold text-[#F7F4EF] transition-colors duration-300 hover:bg-[#B89B65] hover:text-[#302820] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B65]"
        >
          {buttonText}
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
