"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import {
  ArrowRight,
  Award,
  Box,
  CircleDashed,
  Droplet,
  Headset,
  LayoutGrid,
  Layers,
  Mountain,
  Sparkles,
  Sun,
  Truck,
  Weight,
} from "lucide-react";
import { PRODUCTS as SHOP_PRODUCTS } from "../../libs/products";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

// Categories that have no items in products.js yet.
const EXTRA_PRODUCTS = [
  { id: "wax", name: ["Paraffin", "Wax"], category: "wax", image: "/categories/wax.png", href: "/products/wax" },
  { id: "aluminium-powder", name: ["Aluminium", "Powder"], category: "aluminium-powder", image: "/categories/aluminium-powder.png", href: "/products/aluminium-powder" },
  { id: "barium", name: ["Barium", "Sulphate"], category: "barium", image: "/categories/barium.png", href: "/products/barium" },
];

const PRODUCTS = [...SHOP_PRODUCTS, ...EXTRA_PRODUCTS];

const FILTERS = [
  { id: "all", label: "All Products", icon: LayoutGrid },
  { id: "titanium-dioxide", label: "Titanium Dioxide", icon: Sun },
  { id: "wax", label: "Wax", icon: Droplet },
  { id: "ob", label: "OB", icon: Sparkles },
  { id: "calcium", label: "Calcium", icon: Mountain },
  { id: "aluminium-powder", label: "Aluminium Powder", icon: Box },
  { id: "barium", label: "Barium", icon: Weight },
  { id: "lithopone", label: "Lithopone", icon: CircleDashed },
];

// Fewer products than this are shown as a still, centred group.
const MIN_TO_SLIDE = 8;
const SECONDS_PER_CARD = 6;
const HIGHLIGHTS = [
  [Award, "Consistent", "Quality"],
  [Layers, "Wide", "Product Range"],
  [Truck, "Reliable", "Supply"],
  [Headset, "Technical", "Support"],
];

function ProductCard({ product, tabIndex }) {
  const title = product.name.join(" ");

  return (
    <Link
      href={product.href}
      tabIndex={tabIndex}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-[#CFE4F8] bg-white shadow-[0_8px_20px_-12px_rgba(11,42,74,0.35)] transition-colors duration-300 hover:border-[#1273EA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1273EA]"
    >
      {/* Square image area: the whole photo is visible, nothing sits on top */}
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src={product.image}
          alt=""
          fill
          unoptimized
          loading="eager"
          sizes="(min-width: 1024px) 20vw, 270px"
          className="object-contain object-center transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>

      {/* Name sits below the image */}
      <div className="flex flex-1 items-center justify-between gap-2 border-t border-[#CFE4F8] p-3 md:gap-3 md:p-4">
        <h3 className="m-0 min-w-0 break-words text-[13px] md:text-[16px] font-bold leading-[1.3] tracking-[-0.02em]">
          {title}
        </h3>
        <span aria-hidden="true" className="flex h-7 w-7 shrink-0 md:h-9 md:w-9 items-center justify-center rounded-full bg-[#0A2E5C] text-white transition-colors group-hover:bg-[#1273EA]">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

function SliderRow({ items, direction }) {
  const rowRef = useRef(null);
  const paused = useRef(false);
  const dragDistance = useRef(0);

  // The list is repeated 4 times, so jumping by half of it is invisible.
  const cards = [...items, ...items, ...items, ...items];

  const loop = () => {
    const row = rowRef.current;
    const half = row.scrollWidth / 2;
    if (row.scrollLeft <= 0) row.scrollLeft += half;
    else if (row.scrollLeft > half + 1) row.scrollLeft -= half;
  };

  // Auto slide: move 1px every 20ms.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      const row = rowRef.current;
      if (!row || paused.current) return; // row is null once removed
      row.scrollLeft += direction === "right" ? -1 : 1;
      loop();
    }, 20);

    return () => clearInterval(timer);
  }, [direction]);

  return (
    <div
      ref={rowRef}
      onScroll={loop}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onTouchStart={() => (paused.current = true)}
      onTouchEnd={() => setTimeout(() => (paused.current = false), 1500)}
      onFocus={(e) => (paused.current = e.target.matches(":focus-visible"))}
      onBlur={() => (paused.current = false)}
      // Drag with the mouse
      onMouseDown={() => (dragDistance.current = 0)}
      onMouseMove={(e) => {
        if (e.buttons !== 1) return;
        rowRef.current.scrollLeft -= e.movementX;
        dragDistance.current += Math.abs(e.movementX);
      }}
      onDragStart={(e) => e.preventDefault()}
      // Do not open a product after dragging
      onClickCapture={(e) => dragDistance.current > 5 && e.preventDefault()}
      className="cursor-grab select-none overflow-x-auto py-1 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&_a]:cursor-[inherit]"
    >
      <ul className="m-0 flex w-max list-none gap-4 p-0 pr-4">
        {cards.map((product, index) => (
          <li key={index} aria-hidden={index >= items.length} className="w-[270px] shrink-0 lg:w-[19vw]">
            <ProductCard product={product} tabIndex={index >= items.length ? -1 : 0} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CenterOutProducts2() {
  const [filter, setFilter] = useState("all");

  const visible = PRODUCTS.filter((p) => filter === "all" || p.category === filter);
  const half = Math.ceil(visible.length / 2);
  const slides = visible.length >= 8;

  return (
    <section
      aria-labelledby="product-range-heading"
      className={`${poppins.className} relative overflow-hidden bg-gradient-to-b from-white via-[#EEF7FF] to-[#E3F1FD] text-[#0A2448] py-16`}
    >
      <svg aria-hidden="true" viewBox="0 0 1600 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[26%] h-[180px] w-full">
        <path d="M0 60C260 180 520 190 800 100S1340 10 1600 90V140C1340 60 1080 70 800 150S260 210 0 110Z" fill="#BBDFFF" opacity="0.35" />
      </svg>

      <div className="relative w-full pb-8 xl:pb-3.5">
        <header className="relative flex flex-col xl:block xl:h-[163px]">
          <div className="relative z-10 px-5 pb-6 pt-8 sm:px-8 xl:absolute xl:left-[52px] xl:top-[22px] xl:p-0">
            <div className="flex items-center gap-3 xl:gap-2.5">
              <span className="text-[13px] font-semibold uppercase xl:text-[15px]">
                Product Portfolio
              </span>
              <span aria-hidden="true" className="h-[3px] w-14 rounded-full bg-[#1273EA] xl:w-[72px]" />
            </div>
            <h2 id="product-range-heading" className="m-0 mt-1 text-[32px] sm:text-[44px] md:text-[52px] font-bold leading-[1.15] tracking-[-0.03em] xl:mt-0 xl:whitespace-nowrap xl:text-[51px]">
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

        <div role="group" aria-label="Filter products" className="flex flex-wrap justify-center gap-3 px-4 py-6 xl:gap-6 xl:pb-9 xl:pt-3.5">
          {FILTERS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2.5 rounded-full border px-5 text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1273EA] xl:min-w-[130px] xl:gap-3 xl:px-7 xl:text-[13px] ${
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

        {/* Tablet and desktop: two sliding rows */}
        {slides && (
          <div key={filter} className="hidden space-y-4 md:block">
            {/* Row 1 moves left to right, row 2 right to left */}
            <SliderRow items={visible.slice(0, half)} direction="right" />
            <SliderRow items={visible.slice(half)} direction="left" />
          </div>
        )}

        {/* Mobile: 2-column grid. Also used on larger screens when there are too few to slide. */}
        <ul
          className={`m-0 grid list-none grid-cols-2 gap-3 px-4 ${
            slides ? "md:hidden" : "md:flex md:flex-wrap md:justify-center md:gap-4 lg:px-0"
          }`}
        >
          {visible.map((product) => (
            <li key={product.id} className="min-w-0 md:w-[270px] lg:w-[19vw]">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>

        {!visible.length && (
          <p className="px-4 py-10 text-center">No products in this category.</p>
        )}
      </div>
    </section>
  );
}