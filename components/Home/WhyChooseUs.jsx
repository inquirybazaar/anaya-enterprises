"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    title: "Industry-Leading Expertise",
    description:
      "We understand the sourcing, logistics and compliance behind the global chemical trade.",
  },
  {
    title: "Consistent Product Quality",
    description:
      "Products meet strict industry standards and are tested for purity, performance and reliability.",
  },
  {
    title: "Global Import Network",
    description:
      "Partnerships with trusted manufacturers worldwide, at competitive prices.",
  },
  {
    title: "Specialized in Titanium Dioxide",
    description:
      "Rutile and anatase grades for versatile industrial applications.",
  },
  {
    title: "Customer-Centric Approach",
    description:
      "Personalized support, technical guidance and clear communication at every stage.",
  },
  {
    title: "Customized Supply Solutions",
    description:
      "Bulk supply, urgent deliveries or specialized sourcing for niche applications.",
  },
];

export default function WhyChooseUs({
  imageSrc = "/why-choose-us.webp",
  imageAlt = "Gloved hand pouring white titanium dioxide powder",
}) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(".why-reveal", {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      },
      sectionRef
    );

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-choose-heading"
      className="grid bg-[#030708] font-sans text-white lg:min-h-[min(45.8vw,720px)] lg:grid-cols-[47.5%_minmax(0,1fr)]"
    >
      <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 1023px) 100vw, 48vw"
          className="object-cover"
          unoptimized
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[#030708] to-transparent lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[12%] lg:bg-gradient-to-l"
        />
      </div>

      <div className="flex flex-col justify-center px-5 py-10 sm:px-8 lg:py-[clamp(32px,4.6vw,72px)] lg:pl-0 lg:pr-[clamp(32px,4.6vw,72px)]">
        <div className="w-full max-w-[720px]">
          <h2
            id="why-choose-heading"
            className="why-reveal mt-3 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-[46px] xl:mt-[0.6cqw] xl:text-[3cqw]"
          >
            Why Choose Us
          </h2>

          <ul className="m-0 mt-6 grid list-none gap-x-[clamp(24px,2.8vw,40px)] p-0 sm:grid-cols-2 lg:mt-[clamp(22px,2.6vw,40px)]">
            {FEATURES.map(({ title, description }) => (
              <li
                key={title}
                className="why-reveal border-t border-white/15 pb-[clamp(16px,1.8vw,28px)] pt-[clamp(12px,1.3vw,20px)]"
              >
                <h3 className="text-[16px] font-semibold leading-[1.3] text-[#E9A53F] lg:text-[clamp(15px,1.4vw,20px)]">
                  {title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#D5DEE3] lg:text-[clamp(13px,1.15vw,16px)]">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}