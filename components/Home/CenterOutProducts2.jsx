"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Award, Box, ChevronDown, CircleDashed, Droplet, Headset,
  LayoutGrid, Layers, Mountain, Sparkles, Sun, Truck, Weight,
} from "lucide-react";
import { PRODUCTS as SHOP_PRODUCTS } from "../../libs/products";

const PRODUCTS = [
  ...SHOP_PRODUCTS,
  { id: "wax", name: ["Paraffin", "Wax"], category: "wax", image: "/categories/wax.png", href: "/products/wax" },
  { id: "aluminium-powder", name: ["Aluminium", "Powder"], category: "aluminium-powder", image: "/categories/aluminium-powder.png", href: "/products/aluminium-powder" },
  { id: "barium", name: ["Barium", "Sulphate"], category: "barium", image: "/categories/barium.png", href: "/products/barium" },
];

const FILTERS = [
  { id: "all", label: "All Products", icon: LayoutGrid },
  { id: "titanium-dioxide", label: "Titanium Dioxide", icon: Sun },
  { id: "wax", label: "Wax", icon: Droplet },
  { id: "ob", label: "Optical Brightener", icon: Sparkles },
  { id: "calcium", label: "Calcium", icon: Mountain },
  { id: "aluminium-powder", label: "Aluminium Powder", icon: Box },
  { id: "barium", label: "Barium", icon: Weight },
  { id: "lithopone", label: "Lithopone", icon: CircleDashed },
];

const HIGHLIGHTS = [
  [Award, "Consistent", "Quality"],
  [Layers, "Wide", "Product Range"],
  [Truck, "Reliable", "Supply"],
  [Headset, "Technical", "Support"],
];

function ProductCard({ product }) {
  return (
    <Link
      href={product.href}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-[#CFE4F8] bg-white shadow-[0_8px_20px_-12px_rgba(11,42,74,0.35)] transition-colors duration-300 hover:border-[#1273EA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1273EA]"
    >
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src={product.image}
          alt=""
          fill
          unoptimized
          className="object-contain object-center transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 items-center justify-between gap-2 border-t border-[#CFE4F8] p-3 md:gap-3 md:p-4">
        <h3 className="m-0 min-w-0 break-words text-[13px] font-bold leading-[1.3] tracking-[-0.02em] md:text-[16px]">
          {product.name.join(" ")}
        </h3>
        <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0A2E5C] text-white transition-colors group-hover:bg-[#1273EA] md:h-9 md:w-9">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

function AutoRow({ children }) {
  const ref = useRef(null);
  const paused = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const SPEED = 40; // pixels per second
    let position = el.scrollLeft;
    let direction = 1;
    let last;
    let frame;

    const tick = (time) => {
      const elapsed = last === undefined ? 0 : Math.min(time - last, 50);
      last = time;
      const max = el.scrollWidth - el.clientWidth;

      if (paused.current || max <= 0) {
        position = el.scrollLeft; // keep in step with manual scrolling
      } else {
        position += (direction * SPEED * elapsed) / 1000;
        if (position >= max) direction = -1;
        if (position <= 0) direction = 1;
        position = Math.max(0, Math.min(position, max));
        el.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const pause = () => (paused.current = true);
  const resume = () => (paused.current = false);

  return (
    <div
      ref={ref}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
      onTouchCancel={resume}
      onFocus={pause}
      onBlur={resume}
      className="overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {children}
    </div>
  );
}

export default function CenterOutProducts2() {
  const [filter, setFilter] = useState("all");
  const [count, setCount] = useState(8);

  const visible = PRODUCTS.filter((p) => filter === "all" || p.category === filter);
  const half = Math.ceil(visible.length / 2);
  const hasRows = visible.length >= 8;

  return (
    <section
      aria-labelledby="product-range-heading"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#EEF7FF] to-[#E3F1FD] py-6 text-[#0A2448] lg:py-16"
    >
      <svg aria-hidden="true" viewBox="0 0 1600 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[26%] h-[180px] w-full">
        <path d="M0 60C260 180 520 190 800 100S1340 10 1600 90V140C1340 60 1080 70 800 150S260 210 0 110Z" fill="#BBDFFF" opacity="0.35" />
      </svg>

      <div className="relative w-full lg:pb-8 xl:pb-3.5">
        <header className="relative flex flex-col xl:block xl:h-[163px]">
          <div className="relative z-10 px-5 pb-6 sm:px-8 lg:pt-8 xl:absolute xl:left-[52px] xl:top-[22px] xl:p-0">
            <div className="flex items-center gap-3 xl:gap-2.5">
              <span className="text-[13px] font-semibold uppercase xl:text-[15px]">
                Product Portfolio
              </span>
              <span aria-hidden="true" className="h-[3px] w-14 rounded-full bg-[#1273EA] xl:w-[72px]" />
            </div>
            <h2 id="product-range-heading" className="mt-3 text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#06184a] sm:text-[46px] xl:mt-[0.6cqw] xl:text-[3cqw]">
              Our Product <em className="text-gold">Range</em>
            </h2>
            <p className="m-0 mt-2 max-w-[520px] text-[15px] leading-[1.55] text-[#3D5670] xl:mt-1 xl:w-[547px] xl:max-w-none xl:leading-[1.4]">
              A comprehensive range of industrial chemicals and raw materials for
              diverse industrial applications.
            </p>
          </div>

          <ul className="relative z-10 m-0 grid list-none grid-cols-2 gap-y-5 bg-gradient-to-r from-[#0D4585] to-[#06264E] px-4 py-5 text-white sm:grid-cols-4 xl:absolute xl:right-0 xl:top-10 xl:h-[110px] xl:w-[554px] xl:items-center xl:py-0 xl:pl-[58px] xl:pr-3 xl:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
            {HIGHLIGHTS.map(([Icon, first, second]) => (
              <li key={first} className="flex flex-col items-center gap-2 border-white/30 text-center xl:border-l xl:first:border-l-0">
                <Icon aria-hidden="true" strokeWidth={1.6} className="h-8 w-8 xl:h-9 xl:w-9" />
                <span className="text-[13px] font-semibold leading-[1.3] xl:whitespace-nowrap">
                  {first}
                  <br />
                  {second}
                </span>
              </li>
            ))}
          </ul>
        </header>

        {/* Category buttons */}
        <div className="overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:pb-8 xl:pt-3">
          <div role="group" aria-label="Filter products" className="mx-auto flex w-max gap-3 px-4 xl:gap-6">
            {FILTERS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => {
                  setFilter(id);
                  setCount(8);
                }}
                className={`inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full border px-5 text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1273EA] xl:min-w-[130px] xl:gap-3 xl:px-7 xl:text-[13px] ${
                  filter === id
                    ? "border-transparent bg-[#123F6E] text-white shadow-[0_8px_16px_-8px_rgba(11,79,179,0.7)]"
                    : "border-[#D3E6F8] bg-white hover:border-[#1273EA] hover:text-[#1273EA]"
                }`}
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Tablet and desktop: two scrollable rows */}
        {hasRows && (
          <div key={filter} className="hidden space-y-4 md:block">
            {[visible.slice(0, half), visible.slice(half)].map((row, index) => (
              <AutoRow key={index}>
                <ul className="mx-auto flex w-max list-none gap-4 px-4">
                  {row.map((product) => (
                    <li key={product.id} className="w-[270px] shrink-0 lg:w-[19vw]">
                      <ProductCard product={product} />
                    </li>
                  ))}
                </ul>
              </AutoRow>
            ))}
          </div>
        )}

        {/* Mobile grid, also used on larger screens when there are fewer than 8 products */}
        <ul
          className={`m-0 grid list-none grid-cols-2 gap-3 px-4 ${
            hasRows ? "md:hidden" : "md:flex md:flex-wrap md:justify-center md:gap-4"
          }`}
        >
          {visible.slice(0, count).map((product) => (
            <li key={product.id} className="min-w-0 md:w-[270px] lg:w-[19vw]">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>

        {visible.length > count && (
          <div className={`mt-6 flex justify-center ${hasRows ? "md:hidden" : ""}`}>
            <button
              type="button"
              onClick={() => setCount(count + 8)}
              className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#123F6E] px-7 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2E5C]"
            >
              View More
              <ChevronDown aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        )}

        {!visible.length && (
          <p className="px-4 py-10 text-center">No products in this category.</p>
        )}
      </div>
    </section>
  );
}