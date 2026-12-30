"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  { id: "wax", name: "Wax", image: "/categories/wax.png", href: "/products/wax" },
  { id: "titanium-dioxide", name: "Titanium Dioxide", image: "/categories/titanium.png", href: "/products/titanium-dioxide" },
  { id: "lithopone", name: "Lithopone", image: "/categories/lithopone.png", href: "/products/lithopone" },
  { id: "optical-brightener", name: "Optical Brightener", image: "/categories/ob.png", href: "/products/optical-brightener" },
  { id: "calcium-carbonate", name: "Calcium Carbonate", image: "/categories/calcium.png", href: "/products/calcium-carbonate" },
  { id: "barium", name: "Barium", image: "/categories/titanium.png", href: "/products/barium" },
  { id: "aluminium-powder", name: "Aluminium Powder", image: "/categories/aluminium-powder.png", href: "/products/aluminium-powder" },
  { id: "aluminium-powder-2", name: "Aluminium Powder", image: "/categories/aluminium-powder.png", href: "/products/aluminium-powder" },
  { id: "aluminium-powder-3", name: "Aluminium Powder", image: "/categories/aluminium-powder.png", href: "/products/aluminium-powder" },
];

const TILTS = [-11, 8, -6, 12, -9, 6, -13, 9, -7, 11, -5, 10];

export default function CenterOutProducts2({ products = PRODUCTS, limit }) {
  const visibleProducts =
    typeof limit === "number" ? products.slice(0, Math.max(0, limit)) : products;
  const count = visibleProducts.length;
  const columns = Math.max(1, Math.min(Math.ceil(count / 2), 6));
  const thumbs = [...new Set(visibleProducts.map((product) => product.image))];

  const headingId = useId();
  const [thumb, setThumb] = useState(0);

  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const thumbRef = useRef(null);

  useLayoutEffect(() => {
    if (!count) return undefined;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(listRef.current.children, {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.045,
        scrollTrigger: { trigger: listRef.current, start: "top 80%", once: true },
      });
    });

    return () => media.revert();
  }, [count]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || thumbs.length < 2) return undefined;

    let inView = false;
    let flip = null;
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    observer.observe(sectionRef.current);

    const timer = window.setInterval(() => {
      if (!inView || document.hidden || !thumbRef.current) return;
      flip = gsap
        .timeline()
        .to(thumbRef.current, { rotationY: 90, duration: 0.28, ease: "power2.in" })
        .call(() => setThumb((current) => (current + 1) % thumbs.length))
        .set(thumbRef.current, { rotationY: -90 })
        .to(thumbRef.current, { rotationY: 0, duration: 0.5, ease: "power3.out" });
    }, 2200);

    return () => {
      window.clearInterval(timer);
      flip?.kill();
      observer.disconnect();
    };
  }, [thumbs.length]);

  if (!count) return null;

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="relative flex min-h-[clamp(620px,92svh,760px)] flex-col items-center overflow-hidden bg-[#E8F3FB] px-3 pb-12 pt-7 text-[#0D293D] sm:min-h-[clamp(640px,100svh,960px)] sm:justify-center sm:px-12 sm:pb-16 sm:pt-9"
    >
      <div className="flex flex-col items-center text-center">
        <h2
          id={headingId}
          className="whitespace-nowrap text-[clamp(23px,6.5vw,29px)] font-semibold leading-[1.02] tracking-[-0.055em] sm:text-[clamp(30px,3.65vw,60px)]"
        >
          Our{" "}
          <span
            aria-hidden="true"
            className="relative -mx-[0.03em] inline-block h-[0.86em] w-[0.86em] align-[-0.13em]"
            style={{ perspective: "500px" }}
          >
            <span ref={thumbRef} className="absolute inset-0 block">
              <Image
                src={thumbs[thumb % thumbs.length]}
                alt=""
                fill
                unoptimized
                sizes="60px"
                draggable={false}
                className="rotate-[-6deg] object-contain"
              />
            </span>
          </span>{" "}
          <br className="sm:hidden" />
          Products
        </h2>
        <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.5] text-[#456075] [text-wrap:balance] sm:mt-4 sm:text-[17px]">
          Explore our range of industrial chemicals and raw materials.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#0D293D] px-6 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-[#006EBB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006EBB] sm:mt-5"
        >
          View all products
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>

      <ul
        ref={listRef}
        className="m-0 mt-6 flex w-full list-none flex-wrap justify-center gap-y-2 p-0 sm:gap-y-[18px]"
        style={{ maxWidth: columns * 270, "--column": `${100 / columns}%` }}
      >
        {visibleProducts.map((product, index) => (
          <li key={`${product.id}-${index}`} className="w-1/3 sm:w-[max(190px,var(--column))]">
            <Link
              href={product.href}
              className="group block text-center outline-none"
              style={{ "--tilt": `${TILTS[index % TILTS.length] * 0.22}deg` }}
            >
              <span className="relative mx-auto block aspect-square w-[84%] rounded-[18px] transition-transform duration-300 [transform:rotate(var(--tilt))] group-hover:[transform:rotate(calc(var(--tilt)*0.4))_scale(1.08)] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-[#006EBB] group-focus-visible:[transform:rotate(calc(var(--tilt)*0.4))_scale(1.08)] motion-reduce:transition-none">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-[10%] -bottom-[7%] h-[17%]"
                  style={{
                    background:
                      "radial-gradient(closest-side, rgba(13,41,61,0.26), rgba(13,41,61,0.09) 58%, rgba(13,41,61,0))",
                  }}
                />
                <Image
                  src={product.image}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 639px) 31vw, 270px"
                  draggable={false}
                  className="object-contain"
                />
              </span>
              <span className="mt-1.5 block min-h-[38px] px-1 text-[13px] font-semibold leading-[1.25] sm:text-[16px]">
                {product.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
} 