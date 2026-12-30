"use client";

import { Suspense, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Pagination } from "swiper/modules";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Box,
  CircleCheck,
  CircleDashed,
  Database,
  Droplet,
  Headset,
  LayoutGrid,
  Layers,
  Mountain,
  Settings,
  ShieldCheck,
  Sparkle,
  Sparkles,
  Sun,
  Truck,
  Weight,
} from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const PRODUCTS = [
    {
    id: "titanium-dioxide",
    name: ["Titanium", "Dioxide"],
    category: "titanium-dioxide", 
    image: "/categories/titanium.png",
    href: "/products/titanium-dioxide",
    features: [[Sun, "High", "Whiteness"], [ShieldCheck, "UV", "Resistance"]],
  },
  {
    id: "wax",
    name: ["Paraffin", "Wax"],
    category: "waxes",
    image: "/categories/wax.png",
    href: "/products/wax",
    features: [[Droplet, "Excellent", "Stability"], [Layers, "Wide", "Applications"]],
  },
  {
    id: "lithopone",
    name: ["Lithopone", "B-301"],
    category: "pigments",
    image: "/categories/lithopone.png",
    href: "/products/lithopone",
    features: [[Layers, "High", "Opacity"], [Database, "Cost", "Effective"]],
  },
  {
    id: "optical-brightener",
    name: ["Optical", "Brightener", "(OB)"],
    category: "brighteners",
    image: "/categories/ob.png",
    href: "/products/optical-brightener",
    features: [[Sparkle, "Superior", "Brightness"], [CircleCheck, "True", "White Shade"]],
  },
  {
    id: "calcium-carbonate",
    name: ["Calcium", "Carbonate"],
    category: "fillers",
    image: "/categories/calcium.png",
    href: "/products/calcium-carbonate",
    features: [[Mountain, "High", "Purity"], [Settings, "Multi-Industry", "Use"]],
  },
  {
    id: "barium",
    name: ["Barium", "Sulphate"],
    category: "fillers",
    image: "/categories/titanium.png",
    href: "/products/barium",
    features: [[Weight, "High", "Density"], [ShieldCheck, "Chemically", "Inert"]],
  },
  {
    id: "aluminium-powder",
    name: ["Aluminium", "Powder"],
    category: "metals",
    image: "/categories/aluminium-powder.png",
    href: "/products/aluminium-powder",
    features: [[Sparkle, "Metallic", "Lustre"], [Sun, "Light", "Reflective"]],
  },
];

const FILTERS = [
  { id: "all", label: "All Products", icon: LayoutGrid },
  { id: "titanium-dioxide", label: "Titanium Dioxide", icon: Sun },
  { id: "waxes", label: "Waxes", icon: Layers },
  { id: "pigments", label: "Pigments", icon: Mountain },
  { id: "brighteners", label: "Brighteners", icon: Sparkles },
  { id: "fillers", label: "Fillers", icon: CircleDashed },
  { id: "metals", label: "Metal Powders", icon: Box },
];

const ARROW =
  "mb-9 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#BBD8F5] bg-white text-[#0A2E5C] shadow-md transition-colors sm:h-11 sm:w-11 hover:border-[#1273EA] hover:bg-[#1273EA] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1273EA]";

const HIGHLIGHTS = [
  [Award, "Consistent", "Quality"],
  [Layers, "Wide", "Product Range"],
  [Truck, "Reliable", "Supply"],
  [Headset, "Technical", "Support"],
];

function ProductCard({ product, number }) {
  const { name, image, href, features } = product;

  return (
    <article className="group relative aspect-[304/280] w-full overflow-hidden rounded-[22px] border border-[#CFE4F8] bg-gradient-to-br from-white via-white to-[#E4F2FF] shadow-[0_8px_20px_-12px_rgba(11,42,74,0.35)] transition-[transform,box-shadow] duration-300 [container-type:inline-size] hover:-translate-y-1 hover:shadow-[0_16px_28px_-12px_rgba(11,86,180,0.4)] motion-reduce:transition-none">
      <div aria-hidden="true" className="absolute inset-0 bg-[#CFE8FF]/60 [clip-path:polygon(62%_0,100%_0,100%_42%)]" />

      <span aria-hidden="true" className="absolute left-[8cqw] top-[2.4cqw] rounded-[2.4cqw] bg-[#0A2E5C] px-[4.4cqw] py-[1cqw] text-[4cqw] font-semibold leading-[1.4] text-white">
        {String(number).padStart(2, "0")}
      </span>

      <div className="absolute bottom-[3cqw] right-[1.5cqw] top-[10cqw] w-[56cqw]">
        <Image
          src={image}
          alt=""
          fill
          unoptimized
          sizes="200px"
          className="object-contain object-bottom transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>

      <div className="relative flex h-full flex-col items-start pb-[4cqw] pl-[8cqw] pt-[14cqw]">
        <h3 className="m-0 text-[6.6cqw] font-bold leading-[1.18] tracking-[-0.02em]">
          {name.map((line) => (
            <span key={line} className="block">{line} </span>
          ))}
        </h3>
        <span aria-hidden="true" className="mt-[2.6cqw] h-[1.1cqw] w-[9cqw] shrink-0 rounded-full bg-[#1273EA]" />

        <ul className="m-0 mt-[4cqw] list-none space-y-[3.5cqw] p-0">
          {features.map(([Icon, first, second]) => (
            <li key={first + second} className="flex items-center gap-[3.5cqw]">
              <Icon aria-hidden="true" strokeWidth={1.8} className="h-[7.6cqw] w-[7.6cqw] shrink-0 text-[#1262C4]" />
              <span className="text-[4.1cqw] font-medium leading-[1.3]">
                {first}
                <br />
                {second}
              </span>
            </li>
          ))}
        </ul>

        <Link
          href={href}
          aria-label={`View ${name.join(" ")}`}
          className="mt-auto inline-flex h-[11cqw] items-center gap-[2.5cqw] rounded-full bg-[#0A2E5C] px-[5.5cqw] text-[4.1cqw] font-semibold text-white transition-colors after:absolute after:inset-0 hover:bg-[#1273EA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1273EA]"
        >
          View Product
          <ArrowRight aria-hidden="true" className="h-[5cqw] w-[5cqw] transition-transform motion-safe:group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

export default function CenterOutProducts2({
  products = PRODUCTS,
  limit,
  heroImage = "/products/industrial-plant.webp",
}) {
  const headingId = useId();
  const [filter, setFilter] = useState("all");
  const [locked, setLocked] = useState(false);
  const swiperRef = useRef(null);

  const limited =
    typeof limit === "number" ? products.slice(0, Math.max(0, limit)) : products;
  const visible = limited.filter(
    (product) => filter === "all" || product.category === filter
  );

  return (
    <section
      aria-labelledby={headingId}
      className={`${poppins.className} relative overflow-hidden bg-gradient-to-b from-white via-[#EEF7FF] to-[#E3F1FD] text-[#0A2448] py-16`}
    >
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

        <div className="flex items-center gap-2 px-2 sm:gap-3 sm:px-4">
          <button
            type="button"
            aria-label="Previous products"
            onClick={() => swiperRef.current?.slidePrev()}
            className={`${ARROW} ${locked || visible.length < 2 ? "invisible" : ""}`}
          >
            <ArrowLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
          <Suspense fallback={<div aria-hidden="true" className="h-[340px]" />}>
            <Swiper
              key={filter}
              modules={[Pagination, A11y]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                setLocked(swiper.isLocked);
              }}
              onLock={() => setLocked(true)}
              onUnlock={() => setLocked(false)}
              slidesPerView={1}
              slidesPerGroup={1}
              spaceBetween={16}
              speed={700}
              rewind
              watchOverflow
              centerInsufficientSlides
              pagination={{ clickable: true }}
              breakpoints={{
                640: { slidesPerView: 2, slidesPerGroup: 2 },
                1024: { slidesPerView: 3, slidesPerGroup: 3 },
                1280: { slidesPerView: 5, slidesPerGroup: 5 },
              }}
              className="!pb-10 !pt-1 [--swiper-pagination-bottom:4px] [--swiper-pagination-color:#1273EA]"
            >
              {visible.map((product) => (
                <SwiperSlide key={product.id}>
                  <div className="mx-auto max-w-[380px]">
                    <ProductCard product={product} number={limited.indexOf(product) + 1} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </Suspense>
          </div>
          <button
            type="button"
            aria-label="Next products"
            onClick={() => swiperRef.current?.slideNext()}
            className={`${ARROW} ${locked || visible.length < 2 ? "invisible" : ""}`}
          >
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </button>

        </div>

        {!visible.length && (
          <p className="px-4 py-10 text-center">No products in this category.</p>
        )}
      </div>
    </section>
  );
}