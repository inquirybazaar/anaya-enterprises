"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Put the two photos in /public/directors/. Portrait photos (4:5) work best.
// Add a LinkedIn link to show the button; leave it empty to hide it.
const DIRECTORS = [
  {
    id: "dinesh-goyal",
    name: "Dinesh Goyal",
    role: "Director",
    image: "/directors/dinesh-goyal.webp",
    focus: "50% 20%", // which part of the photo stays in view
    linkedin: "",
  },
  {
    id: "anshul-goyal",
    name: "Anshul Goyal",
    role: "Director",
    image: "/directors/anshul-goyal.webp",
    focus: "50% 20%",
    linkedin: "",
  },
];

// `cutout: true` is for product images with a transparent background.
const LINKS = [
  {
    id: "products",
    label: "Products",
    title: "Full range",
    image: "/testi2.webp",
    href: "/products",
    cutout: true,
    place: "lg:col-start-1 lg:row-start-1",
  },
  {
    id: "industries",
    label: "Industries",
    title: "Who we supply",
    description: "Paints, inks, plastics, paper and other industrial sectors.",
    href: "/industries",
    place: "lg:col-start-1 lg:row-start-2",
  },
  {
    id: "titanium-dioxide",
    label: "Product",
    title: "Titanium Dioxide",
    image: "/categories/titanium.png",
    href: "/products/titanium-dioxide",
    cutout: true,
    place: "col-span-2 md:col-span-1 lg:col-start-4 lg:row-start-2",
  },
];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0079CF]";

// The small inward curve where a cut-out meets the edge of a photo.
// `corner` is the corner of this square that touches the photo's edge.
function Curve({ className, corner }) {
  const at = { "bottom left": "100% 0", "bottom right": "0 0" }[corner];
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-6 w-6 ${className}`}
      style={{
        background: `radial-gradient(circle at ${at}, transparent 23.5px, var(--page) 24px)`,
      }}
    />
  );
}

function Portrait({ director }) {
  const imageRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const initials = director.name.split(" ").map((word) => word[0]).join("");

  // Catches a missing photo that failed before React was ready.
  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <article className="director-portrait group relative aspect-[4/5] min-w-0 grow md:aspect-auto md:h-[500px] md:basis-0 lg:h-auto lg:min-h-[580px] lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:grow-[1.16] motion-reduce:transition-none">
      <div className="director-photo absolute inset-0 overflow-hidden rounded-[28px] bg-[#CFE6F6]">
        {failed ? (
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pb-[18%] text-[clamp(88px,11vw,170px)] font-semibold tracking-[-0.06em] text-[#0079CF]/35"
          >
            {initials}
          </span>
        ) : (
          <Image
            ref={imageRef}
            src={director.image}
            alt={`${director.name}, ${director.role}`}
            fill
            unoptimized
            sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 460px"
            onError={() => setFailed(true)}
            className="object-cover"
            style={{ objectPosition: director.focus }}
          />
        )}
      </div>

      {/* Name, set into a cut-out in the corner of the photo */}
      <div className="director-name absolute -bottom-px -left-px rounded-tr-[28px] bg-[var(--page)] pr-6 pt-4">
        <Curve className="-top-6 left-0" corner="bottom left" />
        <Curve className="-right-6 bottom-0" corner="bottom left" />
        <p className="text-[clamp(18px,1.55vw,26px)] leading-[1.2] tracking-[-0.02em] text-[#0D293D]">
          {director.role}
        </p>
        <h3 className="whitespace-nowrap text-[clamp(29px,2.55vw,42px)] font-semibold leading-[1.12] tracking-[-0.04em] text-gold">
          {director.name}
        </h3>
      </div>

      {director.linkedin ? (
        <a
          href={director.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${director.name} on LinkedIn`}
          className={`absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0D293D] transition-colors duration-300 hover:bg-[#0079CF] hover:text-white ${FOCUS}`}
        >
          <span aria-hidden="true" className="text-[19px] font-bold leading-none tracking-[-0.03em]">in</span>
        </a>
      ) : null}
    </article>
  );
}

function LinkCard({ link }) {
  return (
    <Link
      href={link.href}
      className={`director-side group relative block min-h-[210px] rounded-[24px] lg:min-h-0 ${FOCUS} ${link.place} ${link.image ? "" : "overflow-hidden bg-[#D9EDFB] transition-colors duration-300 hover:bg-[#CFE6F6]"}`}
    >
      {link.image ? (
        <>
          <span className="absolute inset-0 block overflow-hidden rounded-[24px] bg-[#0B5C97]">
            <Image
              src={link.image}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 1023px) 50vw, 300px"
              className={`motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-105 ${link.cutout ? "object-contain p-4 pb-16" : "object-cover"}`}
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#06192A]/90 via-[#06192A]/35 to-transparent"
            />
          </span>

          <span className="absolute left-4 top-4 rounded-full bg-[#06192A]/65 px-3 py-1.5 text-[13px] leading-none text-white">
            {link.label}
          </span>
          <span className="absolute bottom-4 left-4 right-[84px] text-[clamp(18px,1.5vw,24px)] font-medium leading-[1.15] tracking-[-0.025em] text-white">
            {link.title}
          </span>
        </>
      ) : (
        <div className="flex h-full flex-col items-start px-4 pt-4 pb-[76px] sm:px-5 sm:pt-5">
          <span className="text-[13px] font-semibold tracking-wide text-[#0079CF]">
            {link.label}
          </span>
          <h3 className="mt-3 text-[clamp(23px,2vw,32px)] font-semibold leading-[1.15] tracking-[-0.035em] text-[#0D293D]">
            {link.title}
          </h3>
          <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-[#456075]">
            {link.description}
          </p>
        </div>
      )}

      {/* Arrow, set into its own cut-out */}
      <span className="absolute -bottom-px -right-px rounded-tl-[34px] bg-[var(--page)] pl-2.5 pt-2.5">
        <Curve className="-top-6 right-0" corner="bottom right" />
        <Curve className="-left-6 bottom-0" corner="bottom right" />
        <span className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#D9EDFB] text-[#0D293D] transition-colors duration-300 group-hover:bg-[#0079CF] group-hover:text-white">
          <ArrowUpRight
            size={21}
            strokeWidth={1.6}
            aria-hidden="true"
            className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-45"
          />
        </span>
      </span>
    </Link>
  );
}

export default function DirectorsSection() {
  const sectionRef = useRef(null);

  // Entrance: the portraits open upwards, then the names slot into place.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: ".director-grid", start: "top 75%", once: true },
          })
          .fromTo(
            ".director-photo",
            { clipPath: "inset(100% 0% 0% 0% round 28px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 28px)",
              duration: 1.2,
              stagger: 0.14,
              ease: "power4.inOut",
              clearProps: "clipPath",
            },
            0
          )
          .from(".director-name", { opacity: 0, x: -18, duration: 0.6, stagger: 0.14, ease: "power3.out" }, 0.85)
          .from(".director-side", { opacity: 0, duration: 0.8, stagger: 0.08, ease: "power1.out" }, 0.5);
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="directors-heading"
      className="overflow-hidden bg-[var(--page)] px-4 py-12 text-[#0D293D] sm:px-8 sm:py-12"
      style={{ "--page": "#F3F8FC" }} // section and cut-out colour
    >
      <div className="mx-auto max-w-[1560px]">
        <h2
          id="directors-heading"
          className="mb-6 text-[clamp(38px,4.6vw,76px)] font-semibold leading-[1.04] tracking-[-0.05em] sm:mb-9"
        >
          Meet our directors
        </h2>

        <div className="director-grid grid gap-4 md:gap-5 lg:grid-cols-[0.68fr_1fr_1fr_0.68fr] lg:grid-rows-2">
          <div className="director-side mb-3 flex flex-col items-start lg:col-start-4 lg:row-start-1 lg:mb-0 lg:pl-1">
            <p className="max-w-[48ch] text-[16px] leading-[1.6] text-[#456075] lg:text-[clamp(15px,1.15vw,18px)]">
              Aanya Enterprises supplies high-quality raw materials and chemical
              solutions for a wide range of industries.
            </p>
            <Link
              href="/contact"
              className={`mt-5 inline-flex h-12 items-center rounded-full bg-[#0D293D] px-7 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-[#0079CF] ${FOCUS}`}
            >
              Contact us
            </Link>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:gap-5 lg:col-span-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {DIRECTORS.map((director) => (
              <Portrait key={director.id} director={director} />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:contents">
            {LINKS.map((link) => (
              <LinkCard key={link.id} link={link} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}