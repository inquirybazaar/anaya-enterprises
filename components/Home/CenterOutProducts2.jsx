"use client";

import { useId, useState } from "react";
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
// Desktop: exactly 5 cards across the row (4 gaps of 1rem between them).
const CARD_WIDTH = "w-[220px] shrink-0 sm:w-[270px] lg:w-[calc((100cqw-4rem)/5)]";

const MARQUEE_CSS = `
  .marquee-track { display: flex; width: max-content; animation: marquee linear infinite; }
  .marquee-right { animation-direction: reverse; }
  .marquee-row:has(a:hover) .marquee-track { animation-play-state: paused; }
  .marquee-row:has(a:focus-visible) { overflow-x: auto; }
  .marquee-row:has(a:focus-visible) .marquee-track { animation: none; }
  @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @media (prefers-reduced-motion: reduce) {
    .marquee-row { overflow-x: auto; }
    .marquee-track { animation: none; }
    .marquee-copy { display: none; }
  }
`;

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
      className="group flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-[#CFE4F8] bg-white shadow-[0_8px_20px_-12px_rgba(11,42,74,0.35)] transition-colors duration-300 [container-type:inline-size] hover:border-[#1273EA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1273EA]"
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
      <div className="flex flex-1 items-center justify-between gap-3 border-t border-[#CFE4F8] p-4">
        <h3 className="m-0 min-w-0 text-[clamp(14px,6cqw,19px)] font-bold leading-[1.3] tracking-[-0.02em]">
          {title}
        </h3>
        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0A2E5C] text-white transition-colors group-hover:bg-[#1273EA]">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

function MarqueeRow({ items, direction }) {
  // Repeat short rows so the track is always wider than the screen.
  const repeats = Math.ceil(MIN_TO_SLIDE / items.length);
  const loop = Array.from({ length: repeats }, () => items).flat();

  return (
    <div className="marquee-row overflow-hidden py-1">
      <div
        className={`marquee-track ${direction === "right" ? "marquee-right" : ""}`}
        style={{ animationDuration: `${loop.length * SECONDS_PER_CARD}s` }}
      >
        {/* Two identical groups make the loop seamless. */}
        {[0, 1].map((group) => (
          <ul
            key={group}
            aria-hidden={group === 1 || undefined}
            className={`m-0 flex list-none gap-4 p-0 pr-4 ${group === 1 ? "marquee-copy" : ""}`}
          >
            {loop.map((product, index) => {
              const isCopy = group === 1 || index >= items.length;
              return (
                <li
                  key={`${product.id}-${index}`}
                  aria-hidden={isCopy || undefined}
                  className={CARD_WIDTH}
                >
                  <ProductCard product={product} tabIndex={isCopy ? -1 : undefined} />
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function CenterOutProducts2({
  products = PRODUCTS,
  limit,
  heroImage = "/products/industrial-plant.webp",
}) {
  const headingId = useId();
  const [filter, setFilter] = useState("all");

  const limited =
    typeof limit === "number" ? products.slice(0, Math.max(0, limit)) : products;
  const visible = limited.filter(
    (product) => filter === "all" || product.category === filter
  );
  const half = Math.ceil(visible.length / 2);

  return (
    <section
      aria-labelledby={headingId}
      className={`${poppins.className} relative overflow-hidden bg-gradient-to-b from-white via-[#EEF7FF] to-[#E3F1FD] text-[#0A2448] py-16`}
    >
      <style>{MARQUEE_CSS}</style>

      <svg aria-hidden="true" viewBox="0 0 1600 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[26%] h-[180px] w-full">
        <path d="M0 60C260 180 520 190 800 100S1340 10 1600 90V140C1340 60 1080 70 800 150S260 210 0 110Z" fill="#BBDFFF" opacity="0.35" />
      </svg>

      <div className="relative w-full pb-8 [container-type:inline-size] xl:pb-[1cqw]">
        <header className="relative flex flex-col xl:block xl:h-[11.3cqw]">
          <div className="relative z-10 px-5 pb-6 pt-8 sm:px-8 xl:absolute xl:left-[3.6cqw] xl:top-[1.5cqw] xl:p-0">
            <div className="flex items-center gap-3 xl:gap-[0.7cqw]">
              <span className="text-[13px] font-semibold uppercase xl:text-[1.05cqw]">
                Product Portfolio
              </span>
              <span aria-hidden="true" className="h-[3px] w-14 rounded-full bg-[#1273EA] xl:h-[0.2cqw] xl:w-[5cqw]" />
            </div>
            <h2 id={headingId} className="m-0 mt-1 text-[clamp(32px,7vw,52px)] font-bold leading-[1.15] tracking-[-0.03em] xl:mt-0 xl:whitespace-nowrap xl:text-[3.55cqw]">
              Our Product <em className="text-gold">Range</em>
            </h2>
            <p className="m-0 mt-2 max-w-[520px] text-[15px] leading-[1.55] text-[#3D5670] xl:mt-[0.3cqw] xl:w-[38cqw] xl:max-w-none xl:text-[1.08cqw] xl:leading-[1.4]">
              A comprehensive range of industrial chemicals and raw materials for
              diverse industrial applications.
            </p>
          </div>

          {/* <div className="relative h-[200px]  sm:h-[260px] xl:absolute xl:right-0 xl:top-0 xl:h-full xl:w-[59.5cqw] xl:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
            <Image
              src={heroImage}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 1279px) 100vw, 60vw"
              className="object-cover object-left"
            />
          </div> */}

          <ul className="relative z-10 m-0 grid list-none grid-cols-2 gap-y-5 bg-gradient-to-r from-[#0D4585] to-[#06264E] px-4 py-5 text-white sm:grid-cols-4 xl:absolute xl:right-0 xl:top-[2.8cqw] xl:h-[7.6cqw] xl:w-[38.5cqw] xl:items-center xl:py-0 xl:pl-[4cqw] xl:pr-[0.8cqw] xl:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
            {HIGHLIGHTS.map(([Icon, first, second]) => (
              <li key={first} className="flex flex-col items-center gap-2 border-white/30 text-center xl:gap-[0.5cqw] xl:border-l xl:first:border-l-0">
                <Icon aria-hidden="true" strokeWidth={1.6} className="h-8 w-8 xl:h-[2.4cqw] xl:w-[2.4cqw]" />
                <span className="text-[13px] font-semibold leading-[1.3] xl:whitespace-nowrap xl:text-[0.92cqw]">
                  {first}
                  <br />
                  {second}
                </span>
              </li>
            ))}
          </ul>
        </header>

        <div role="group" aria-label="Filter products" className="flex flex-wrap justify-center gap-3 px-4 py-6 xl:gap-[1.65cqw] xl:pb-[2.5cqw] xl:pt-[1cqw]">
          {FILTERS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2.5 rounded-full border px-5 text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1273EA] xl:h-[3cqw] xl:min-w-[9cqw] xl:gap-[0.8cqw] xl:px-[2cqw] xl:text-[0.92cqw] ${
                filter === id
                  ? "border-transparent bg-[#123F6E] text-white shadow-[0_8px_16px_-8px_rgba(11,79,179,0.7)]"
                  : "border-[#D3E6F8] bg-white hover:border-[#1273EA] hover:text-[#1273EA]"
              }`}
            >
              <Icon aria-hidden="true" className="h-5 w-5 text-current xl:h-[1.6cqw] xl:w-[1.6cqw]" />
              {label}
            </button>
          ))}
        </div>

        {visible.length >= MIN_TO_SLIDE ? (
          <div key={filter} className="space-y-4">
            {/* Row 1 moves left to right, row 2 right to left */}
            <MarqueeRow items={visible.slice(0, half)} direction="right" />
            <MarqueeRow items={visible.slice(half)} direction="left" />
          </div>
        ) : (
          <ul className="m-0 flex list-none flex-wrap justify-center gap-4 px-4 lg:px-0">
            {visible.map((product) => (
              <li key={product.id} className={CARD_WIDTH}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        )}

        {!visible.length && (
          <p className="px-4 py-10 text-center">No products in this category.</p>
        )}
      </div>
    </section>
  );
}